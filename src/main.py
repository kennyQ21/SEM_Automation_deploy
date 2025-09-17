"""
FastAPI application for SEM automation.
"""
import os
import json
from datetime import datetime
from typing import List, Dict, Any
from fastapi import FastAPI, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from src.workflow_manager import WorkflowManager

app = FastAPI(
    title="SEM Automation API",
    description="Intelligent SEM campaign planning with LangGraph and OpenAI GPT-4",
    version="2.0.0"
)

# Add CORS middleware with production settings
allowed_origins = [
    "http://localhost:3000", 
    "http://127.0.0.1:3000", 
    "http://localhost:8001",
    "https://*.netlify.app",  # Allow all Netlify domains
    "https://semfrontend.netlify.app",  # Your specific Netlify domain
]

# Get additional origins from environment variable
import os
additional_origins = os.getenv("ALLOWED_ORIGINS", "").split(",")
allowed_origins.extend([origin.strip() for origin in additional_origins if origin.strip()])

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],  # Include OPTIONS for preflight requests
    allow_headers=["*"],
)

# Health check endpoint for Railway
@app.get("/")
async def health_check():
    """Health check endpoint for Railway deployment."""
    return {
        "status": "healthy",
        "service": "SEM Automation API",
        "version": "2.0.0",
        "timestamp": datetime.now().isoformat()
    }

@app.get("/health")
async def health():
    """Alternative health check endpoint."""
    return {"status": "ok"}

class GeneratePlanRequest(BaseModel):
    """Request model for plan generation."""
    brand_url: str = Field(..., pattern=r'^https?://.+$', description="Valid HTTP(S) URL")
    competitor_urls: List[str] = Field(default_factory=list, max_length=5, description="Up to 5 competitor URLs")
    target_location: str = Field(..., min_length=1, max_length=500, description="Target geographic locations (can be multiple)")
    monthly_budget: float = Field(..., ge=300, le=1500000, description="Total monthly budget in USD (300-1.5M)")
    shopping_budget: float = Field(..., ge=100, le=500000, description="Shopping ads budget in USD")
    search_budget: float = Field(..., ge=100, le=500000, description="Search ads budget in USD") 
    pmax_budget: float = Field(..., ge=100, le=500000, description="Performance Max budget in USD")
    business_category: str = Field(..., min_length=1, max_length=50, description="Business category")
    target_roas: float = Field(default=3.0, ge=1.0, le=20.0, description="Target ROAS (1.0-20.0)")

class JobStatus(BaseModel):
    """Response model for job status."""
    job_id: str
    status: str
    progress: float = 0.0
    results: Dict[str, Any] = None
    errors: List[str] = []

# Store job statuses in memory (use Redis in production)
job_statuses: Dict[str, JobStatus] = {}

# Cleanup old jobs (older than 1 hour)
async def cleanup_old_jobs():
    """Clean up jobs older than 1 hour to prevent memory leaks."""
    cutoff_time = datetime.now().timestamp() - 3600  # 1 hour ago
    jobs_to_remove = []
    
    for job_id, status in job_statuses.items():
        # Simple timestamp extraction from job_id (format: job_YYYYMMDD_HHMMSS)
        try:
            date_str = job_id.split('_')[1] + '_' + job_id.split('_')[2]
            job_time = datetime.strptime(date_str, '%Y%m%d_%H%M%S').timestamp()
            if job_time < cutoff_time:
                jobs_to_remove.append(job_id)
        except (IndexError, ValueError):
            # If job_id format is unexpected, keep the job (safer)
            continue
    
    for job_id in jobs_to_remove:
        del job_statuses[job_id]
    
    if jobs_to_remove:
        print(f"🧹 Cleaned up {len(jobs_to_remove)} old job(s)")
    
@app.post("/api/v1/generate-plan", response_model=JobStatus)
async def generate_plan(
    request: GeneratePlanRequest,
    background_tasks: BackgroundTasks
) -> JobStatus:
    """Generate an SEM plan asynchronously."""
    try:
        # Add job cleanup task
        background_tasks.add_task(cleanup_old_jobs)
        
        # Initialize workflow manager
        workflow_manager = WorkflowManager()
        
        # Create initial job status
        job_status = JobStatus(
            job_id=f"job_{datetime.now().strftime('%Y%m%d_%H%M%S')}",
            status="pending",
            progress=0.0
        )
        job_statuses[job_status.job_id] = job_status
        
        # Start workflow execution in background
        background_tasks.add_task(
            execute_workflow_task,
            workflow_manager,
            request.dict(),
            job_status.job_id
        )
        
        return job_status
        
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error starting plan generation: {str(e)}"
        )

@app.get("/api/v1/job/{job_id}", response_model=JobStatus)
async def get_job_status(job_id: str) -> JobStatus:
    """Get the status of a plan generation job."""
    if job_id not in job_statuses:
        raise HTTPException(
            status_code=404,
            detail=f"Job {job_id} not found"
        )
    return job_statuses[job_id]

async def execute_workflow_task(
    workflow_manager: WorkflowManager,
    request_data: Dict[str, Any],
    job_id: str
) -> None:
    """Execute workflow in background and update job status."""
    try:
        # Update status to running
        job_statuses[job_id].status = "running"
        job_statuses[job_id].progress = 0.1
        
        # Execute workflow
        result = await workflow_manager.execute_workflow(request_data)
        
        if result["status"] == "success":
            # Save deliverables to files
            save_deliverables(result["results"], job_id)
            
            # Update job status
            job_statuses[job_id].status = "completed"
            job_statuses[job_id].progress = 1.0
            job_statuses[job_id].results = result["results"]
            
        else:
            job_statuses[job_id].status = "failed"
            job_statuses[job_id].errors.append(result["error"])
            
    except Exception as e:
        job_statuses[job_id].status = "failed"
        job_statuses[job_id].errors.append(str(e))

def save_deliverables(results: Dict[str, Any], job_id: str) -> None:
    """Save campaign deliverables to files."""
    try:
        # Create output directory for job
        output_dir = f"data/jobs/{job_id}"
        os.makedirs(output_dir, exist_ok=True)
        
        # Save keyword groups
        if "ad_groups" in results:
            with open(f"{output_dir}/keyword_groups.csv", "w") as f:
                f.write("ad_group,keyword,intent,search_volume,suggested_bid\n")
                for group in results["ad_groups"]:
                    for kw in group["keywords"]:
                        f.write(f"{group['name']},{kw['keyword']}," +
                               f"{kw['intent']},{kw['search_volume']}," +
                               f"{kw['suggested_bid']}\n")
        
        # Save PMax assets
        if "pmax_campaign" in results:
            with open(f"{output_dir}/pmax_assets.json", "w") as f:
                json.dump(results["pmax_campaign"], f, indent=2)
                
        # Save shopping campaign settings
        if "shopping_campaign" in results:
            with open(f"{output_dir}/shopping_settings.json", "w") as f:
                json.dump(results["shopping_campaign"], f, indent=2)
            
            # Save detailed CPC calculations  
            shopping_data = results["shopping_campaign"]
            if "bidding" in shopping_data and "keyword_bids" in shopping_data["bidding"]:
                with open(f"{output_dir}/shopping_cpcs.csv", "w") as f:
                    f.write("ad_group,keyword,search_volume,competition,target_cpa,computed_cpc\n")
                    for bid in shopping_data["bidding"]["keyword_bids"]:
                        f.write(f"{shopping_data.get('name', 'Shopping Campaign')},{bid['keyword']}," +
                               f"{bid['search_volume']},{bid['competition']}," +
                               f"{bid['target_cpa']},{bid['computed_cpc']}\n")
                
    except Exception as e:
        print(f"Error saving deliverables: {str(e)}")
                   
if __name__ == '__main__':
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
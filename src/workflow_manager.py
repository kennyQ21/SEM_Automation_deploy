"""
Workflow manager for orchestrating the SEM automation pipeline.
"""
import logging
from datetime import datetime
from typing import Dict, Any
from src.workflow import WorkflowBuilder
from src.config import load_config

class WorkflowManager:
    def __init__(self):
        self.config = load_config()
        self.workflow_builder = WorkflowBuilder(self.config)
            
    async def execute_workflow(self, request_data: Dict[str, Any]) -> Dict[str, Any]:
        try:
            # Call the workflow builder's execute method directly
            result_dict = await self.workflow_builder.execute_workflow(request_data)
            
            if result_dict.get("status") == "error":
                return {"status": "failed", "error": result_dict.get("error")}
            
            final_report = result_dict.get("results")
            if not final_report:
                # Check for errors in different formats
                errors = result_dict.get("errors", [])
                if hasattr(result_dict, 'error_log'):
                    errors.extend(result_dict.error_log)
                elif isinstance(result_dict, dict) and 'error_log' in result_dict:
                    errors.extend(result_dict['error_log'])
                
                error_msg = "Workflow finished but produced no report."
                if errors:
                    error_msg += f" Errors: {'; '.join(errors)}"
                return {"status": "failed", "error": error_msg}
                
            # Format results into the exact structure the frontend expects
            # Frontend expects plural arrays, not singular objects
            search_campaign = final_report.get("search_campaign", {"ad_groups": []})
            shopping_campaign = final_report.get("shopping_campaign", {"product_bids": []}) 
            pmax_campaign = final_report.get("pmax_campaign", {"themes": []})
            
            # Ensure campaigns have names for display
            if search_campaign.get("ad_groups"):
                search_campaign["name"] = "Search Campaign"
            if shopping_campaign.get("product_bids"):
                shopping_campaign["name"] = "Shopping Campaign"
            if pmax_campaign.get("themes"):
                pmax_campaign["name"] = "Performance Max Campaign"
            
            formatted_results = {
                "search_campaigns": [search_campaign] if search_campaign.get("ad_groups") else [],
                "shopping_campaigns": [shopping_campaign] if shopping_campaign.get("product_bids") else [],
                "performance_max_campaigns": [pmax_campaign] if pmax_campaign.get("themes") else [],
                "summary": {
                    "total_campaigns": (1 if search_campaign.get("ad_groups") else 0) + 
                                     (1 if shopping_campaign.get("product_bids") else 0) + 
                                     (1 if pmax_campaign.get("themes") else 0),
                    "total_keywords": self._count_keywords(final_report),
                    "total_volume": self._calculate_volume(final_report),
                    "avg_cpc": self._calculate_avg_cpc(final_report)
                },
                "metadata": {
                    "generated_at": datetime.now().isoformat(),
                    "job_id": request_data.get("job_id"),
                    "budget_allocation": final_report.get("budget_allocation", {})
                }
            }

            return {"status": "success", "results": formatted_results}
            
        except Exception as e:
            logging.exception("Critical error in WorkflowManager")
            return {"status": "failed", "error": str(e)}

    def _count_keywords(self, final_report: Dict[str, Any]) -> int:
        """Count total keywords across all campaigns."""
        total = 0
        
        # Search campaign keywords
        search_campaign = final_report.get("search_campaign", {})
        for ad_group in search_campaign.get("ad_groups", []):
            total += len(ad_group.get("keywords", []))
        
        # Shopping campaign keywords
        shopping_campaign = final_report.get("shopping_campaign", {})
        total += len(shopping_campaign.get("product_bids", []))
        
        # Performance Max keywords  
        pmax_campaign = final_report.get("pmax_campaign", {})
        for theme in pmax_campaign.get("themes", []):
            total += len(theme.get("keywords", []))
            
        return total
    
    def _calculate_volume(self, final_report: Dict[str, Any]) -> int:
        """Calculate total search volume across all campaigns."""
        total_volume = 0
        
        # Search campaign volume
        search_campaign = final_report.get("search_campaign", {})
        for ad_group in search_campaign.get("ad_groups", []):
            for keyword in ad_group.get("keywords", []):
                total_volume += keyword.get("search_volume", 0)
        
        # Shopping campaign volume
        shopping_campaign = final_report.get("shopping_campaign", {})
        for bid in shopping_campaign.get("product_bids", []):
            total_volume += bid.get("search_volume", 0)
            
        return total_volume
    
    def _calculate_avg_cpc(self, final_report: Dict[str, Any]) -> float:
        """Calculate average CPC across all campaigns."""
        total_cpc = 0
        total_keywords = 0
        
        # Search campaign CPCs
        search_campaign = final_report.get("search_campaign", {})
        for ad_group in search_campaign.get("ad_groups", []):
            for keyword in ad_group.get("keywords", []):
                if keyword.get("suggested_bid", 0) > 0:
                    total_cpc += keyword.get("suggested_bid", 0)
                    total_keywords += 1
        
        # Shopping campaign CPCs
        shopping_campaign = final_report.get("shopping_campaign", {})
        for bid in shopping_campaign.get("product_bids", []):
            if bid.get("computed_cpc", 0) > 0:
                total_cpc += bid.get("computed_cpc", 0)
                total_keywords += 1
                
        return round(total_cpc / total_keywords, 2) if total_keywords > 0 else 0.0
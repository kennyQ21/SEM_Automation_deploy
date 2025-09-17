import React, { useState, useEffect } from 'react';
import {
  Card,
  Progress,
  Steps,
  Typography,
  Space,
  Spin,
  Timeline,
  Row,
  Col,
  Alert,
  Tag
} from 'antd';
import {
  LoadingOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  RocketOutlined,
  GlobalOutlined,
  BulbOutlined,
  ThunderboltOutlined
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;

const LoadingProgress = ({ progress, jobId, steps, currentStep }) => {
  const [currentPhase, setCurrentPhase] = useState(0);
  const [phaseDetails, setPhaseDetails] = useState([]);

  // Processing phases with enhanced details
  const processingPhases = [
    {
      title: '🌐 Website Analysis',
      description: 'Analyzing your website content, products, and target audience',
      technical: 'Extracting content, identifying business focus, analyzing page structure',
      icon: <GlobalOutlined />,
      duration: '15-30 seconds',
      color: '#1890ff'
    },
    {
      title: '🔍 Keyword Discovery', 
      description: 'Discovering high-value keywords using Google Keyword Planner API',
      technical: 'Fetching search volumes, competition data, and bid estimates',
      icon: <BulbOutlined />,
      duration: '30-45 seconds',
      color: '#52c41a'
    },
    {
      title: '🧠 AI Clustering',
      description: 'Organizing keywords into semantic groups using machine learning',
      technical: 'Vector embeddings, similarity analysis, intelligent grouping',
      icon: <ThunderboltOutlined />,
      duration: '20-30 seconds',
      color: '#faad14'
    },
    {
      title: '🚀 Campaign Generation',
      description: 'Creating Search, Shopping & Performance Max campaigns with optimized targeting',
      technical: 'Building ad groups, calculating bids, generating ad copy and themes',
      icon: <RocketOutlined />,
      duration: '15-25 seconds',
      color: '#eb2f96'
    }
  ];

  // Update current phase based on progress
  useEffect(() => {
    if (progress >= 90) {
      setCurrentPhase(3);
    } else if (progress >= 60) {
      setCurrentPhase(2);
    } else if (progress >= 30) {
      setCurrentPhase(1);
    } else {
      setCurrentPhase(0);
    }
  }, [progress]);

  // Simulate phase completion details
  useEffect(() => {
    const timer = setTimeout(() => {
      const newDetails = [...phaseDetails];
      
      if (currentPhase > phaseDetails.length - 1) {
        const phase = processingPhases[phaseDetails.length];
        if (phase) {
          newDetails.push({
            phase: phase.title,
            status: 'completed',
            timestamp: new Date().toLocaleTimeString()
          });
          setPhaseDetails(newDetails);
        }
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [currentPhase, phaseDetails.length]);

  const getPhaseStatus = (index) => {
    if (index < currentPhase) return 'finish';
    if (index === currentPhase) return 'process';
    return 'wait';
  };

  const getTimelineColor = (index) => {
    if (index < currentPhase) return 'green';
    if (index === currentPhase) return 'blue';
    return 'gray';
  };

  return (
    <div className="loading-progress-container fade-in">
      {/* Steps indicator */}
      <Card className="steps-card" style={{ marginBottom: 24, borderRadius: 12 }}>
        <Steps current={currentStep} items={steps} />
      </Card>

      {/* Main loading card */}
      <Card
        style={{
          borderRadius: 16,
          boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
          border: 'none',
          background: 'linear-gradient(135deg, #f6f9fc 0%, #ffffff 100%)'
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <Spin
            indicator={<LoadingOutlined style={{ fontSize: 48, color: '#1890ff' }} spin />}
            style={{ marginBottom: 16 }}
          />
          <Title level={2} style={{ marginBottom: 8, color: '#1890ff' }}>
            🚀 Generating SEM Campaigns
          </Title>
          <Paragraph style={{ fontSize: 16, color: '#666', marginBottom: 0 }}>
            Our AI is analyzing your website and creating professional campaigns
          </Paragraph>
        </div>

        {/* Job ID */}
        {jobId && (
          <Alert
            message={
              <Space>
                <Text strong>Job ID:</Text>
                <Tag color="blue">{jobId}</Tag>
              </Space>
            }
            type="info"
            showIcon={false}
            style={{
              marginBottom: 32,
              borderRadius: 8,
              textAlign: 'center'
            }}
          />
        )}

        {/* Progress bar */}
        <div style={{ marginBottom: 40 }}>
          <Progress
            percent={progress}
            strokeColor={{
              '0%': '#1890ff',
              '100%': '#52c41a',
            }}
            strokeWidth={12}
            style={{ marginBottom: 16 }}
          />
          <div style={{ textAlign: 'center' }}>
            <Text style={{ fontSize: 16, fontWeight: 600, color: '#1890ff' }}>
              {progress}% Complete
            </Text>
          </div>
        </div>

        {/* Processing phases */}
        <Row gutter={[24, 24]}>
          <Col xs={24} lg={14}>
            <Card
              title={
                <Space>
                  <ThunderboltOutlined style={{ color: '#1890ff' }} />
                  <span>Processing Phases</span>
                </Space>
              }
              size="small"
              style={{ borderRadius: 8 }}
            >
              <Steps
                direction="vertical"
                size="small"
                current={currentPhase}
                items={processingPhases.map((phase, index) => ({
                  title: phase.title,
                  description: (
                    <div>
                      <div>{phase.description}</div>
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        Expected: {phase.duration}
                      </Text>
                    </div>
                  ),
                  icon: getPhaseStatus(index) === 'finish' ? 
                    <CheckCircleOutlined style={{ color: '#52c41a' }} /> : 
                    getPhaseStatus(index) === 'process' ? 
                    <LoadingOutlined style={{ color: '#1890ff' }} /> : 
                    <ClockCircleOutlined style={{ color: '#d9d9d9' }} />,
                  status: getPhaseStatus(index)
                }))}
              />
            </Card>
          </Col>

          <Col xs={24} lg={10}>
            <Card
              title={
                <Space>
                  <CheckCircleOutlined style={{ color: '#52c41a' }} />
                  <span>Expected Deliverables</span>
                </Space>
              }
              size="small"
              style={{ borderRadius: 8 }}
            >
              <Space direction="vertical" size="middle" style={{ width: '100%' }}>
                <div className="deliverable-item">
                  <Space>
                    <span style={{ fontSize: 16 }}>🔍</span>
                    <div>
                      <Text strong>Search Campaigns</Text>
                      <br />
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        Keyword groups with ≥500 search volume
                      </Text>
                    </div>
                  </Space>
                </div>
                
                <div className="deliverable-item">
                  <Space>
                    <span style={{ fontSize: 16 }}>🛒</span>
                    <div>
                      <Text strong>Shopping Campaigns</Text>
                      <br />
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        Optimized CPC bids with 2% conversion rate
                      </Text>
                    </div>
                  </Space>
                </div>
                
                <div className="deliverable-item">
                  <Space>
                    <span style={{ fontSize: 16 }}>⚡</span>
                    <div>
                      <Text strong>Performance Max</Text>
                      <br />
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        AI-driven campaign themes and targeting
                      </Text>
                    </div>
                  </Space>
                </div>

                <div className="deliverable-item">
                  <Space>
                    <span style={{ fontSize: 16 }}>📊</span>
                    <div>
                      <Text strong>Analytics & Metrics</Text>
                      <br />
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        Volume, CPC, and performance projections
                      </Text>
                    </div>
                  </Space>
                </div>
              </Space>
            </Card>
          </Col>
        </Row>

        {/* Processing timeline */}
        {phaseDetails.length > 0 && (
          <Card
            title="Processing Timeline"
            style={{ marginTop: 24, borderRadius: 8 }}
            size="small"
          >
            <Timeline
              items={phaseDetails.map((detail, index) => ({
                color: 'green',
                children: (
                  <div>
                    <Text strong>{detail.phase}</Text>
                    <Text type="secondary" style={{ marginLeft: 8, fontSize: 12 }}>
                      Completed at {detail.timestamp}
                    </Text>
                  </div>
                )
              }))}
            />
          </Card>
        )}

        {/* Tips while waiting */}
        <Card
          style={{
            marginTop: 24,
            borderRadius: 8,
            background: 'linear-gradient(135deg, #e6f7ff, #f0f9ff)',
            border: '1px solid #91d5ff'
          }}
          size="small"
        >
          <Space direction="vertical" size="small" style={{ width: '100%' }}>
            <Text strong style={{ color: '#1890ff' }}>
              💡 What's happening behind the scenes:
            </Text>
            <ul style={{ margin: 0, paddingLeft: 20, color: '#666' }}>
              <li>Analyzing your website content and structure</li>
              <li>Querying Google Keyword Planner API for relevant keywords</li>
              <li>Filtering keywords with ≥500 monthly search volume</li>
              <li>Using AI to group keywords semantically</li>
              <li>Calculating optimized CPC bids based on 2% conversion rate</li>
              <li>Generating campaign themes and ad group structures</li>
            </ul>
          </Space>
        </Card>

        <div style={{ textAlign: 'center', marginTop: 24 }}>
          <Text type="secondary" style={{ fontSize: 12 }}>
            🔒 Processing securely with enterprise-grade infrastructure
          </Text>
        </div>
      </Card>
    </div>
  );
};

export default LoadingProgress;
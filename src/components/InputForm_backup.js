import React, { useState } from 'react';
import {
  Card,
  Form,
  Input,
  Select,
  Button,
  Steps,
  Row,
  Col,
  Typography,
  Space,
  Divider,
  Alert,
  Tooltip,
  InputNumber,
  Badge,
  Tag
} from 'antd';
import {
  GlobalOutlined,
  RocketOutlined,
  InfoCircleOutlined,
  CheckCircleOutlined,
  DollarOutlined,
  AimOutlined,
  BulbOutlined,
  StarOutlined
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;

const InputForm = ({ onSubmit, loading, steps, currentStep }) => {
  const [form] = Form.useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (values) => {
    try {
      setIsSubmitting(true);
      
      // Ensure proper data formatting to match backend API
      const formData = {
        brand_url: values.brand_url.trim(),
        competitor_urls: values.competitor_urls 
          ? values.competitor_urls.split('\n')
              .map(url => url.trim())
              .filter(url => url.length > 0)
          : [],
        business_category: values.business_category,
        target_location: values.target_location,
        monthly_budget: parseFloat(values.monthly_budget),
        target_roas: parseFloat(values.target_roas) || 3.0
      };

      await onSubmit(formData);
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const businessTypes = [
    { 
      value: 'ecommerce', 
      label: 'E-commerce & Online Retail', 
      icon: '🛒',
      desc: 'Online stores, marketplaces, product sales',
      examples: 'Amazon, Shopify stores, online boutiques'
    },
    { 
      value: 'saas', 
      label: 'SaaS & Technology', 
      icon: '💻',
      desc: 'Software, apps, tech platforms',
      examples: 'CRM tools, project management, analytics'
    },
    { 
      value: 'service', 
      label: 'Professional Services', 
      icon: '⚖️',
      desc: 'Consulting, legal, accounting, agencies',
      examples: 'Marketing agencies, law firms, consultants'
    },
    { 
      value: 'healthcare', 
      label: 'Healthcare & Medical', 
      icon: '🏥',
      desc: 'Medical services, wellness, healthcare',
      examples: 'Clinics, dental practices, telemedicine'
    },
    { 
      value: 'education', 
      label: 'Education & Training', 
      icon: '🎓',
      desc: 'Schools, courses, online learning',
      examples: 'Online courses, tutoring, universities'
    },
    { 
      value: 'finance', 
      label: 'Finance & Insurance', 
      icon: '🏦',
      desc: 'Banking, loans, insurance, investments',
      examples: 'Credit cards, mortgages, life insurance'
    },
    { 
      value: 'real_estate', 
      label: 'Real Estate', 
      icon: '🏠',
      desc: 'Property sales, rentals, agents',
      examples: 'Home sales, apartment rentals, realtors'
    },
    { 
      value: 'travel', 
      label: 'Travel & Hospitality', 
      icon: '✈️',
      desc: 'Hotels, flights, travel services',
      examples: 'Booking sites, hotels, travel agencies'
    },
    { 
      value: 'automotive', 
      label: 'Automotive', 
      icon: '🚗',
      desc: 'Car sales, repairs, auto services',
      examples: 'Car dealerships, auto repair, parts'
    },
    { 
      value: 'food', 
      label: 'Food & Restaurant', 
      icon: '🍕',
      desc: 'Restaurants, food delivery, catering',
      examples: 'Local restaurants, food apps, catering'
    },
    { 
      value: 'fitness', 
      label: 'Fitness & Wellness', 
      icon: '💪',
      desc: 'Gyms, personal training, wellness',
      examples: 'Fitness studios, personal trainers, spas'
    },
    { 
      value: 'other', 
      label: 'Other Business Type', 
      icon: '🏢',
      desc: 'Other business categories',
      examples: 'Manufacturing, non-profit, entertainment'
    }
  ];

  return (
    <div className="input-form-container fade-in">
      {/* Steps indicator */}
      <Card className="steps-card" style={{ marginBottom: 24, borderRadius: 12 }}>
        <Steps current={currentStep} items={steps} />
      </Card>

      {/* Main form card */}
      <Card
        className="form-card"
        style={{
          borderRadius: 16,
          boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
          border: 'none'
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div style={{ marginBottom: 16 }}>
            <Badge count="AI Powered" style={{ backgroundColor: '#52c41a' }}>
              <RocketOutlined style={{ fontSize: 48, color: '#1890ff' }} />
            </Badge>
          </div>
          <Title level={1} style={{ marginBottom: 8, color: '#1890ff', fontSize: 32 }}>
            SEM Campaign Generator
          </Title>
          <Paragraph style={{ fontSize: 18, color: '#666', marginBottom: 16, maxWidth: 600, margin: '0 auto 16px' }}>
            Create professional Google Ads campaigns in minutes with AI-powered keyword research and optimization
          </Paragraph>
          <Space size="large">
            <Tag icon={<CheckCircleOutlined />} color="success">Search Campaigns</Tag>
            <Tag icon={<CheckCircleOutlined />} color="success">Shopping Campaigns</Tag>
            <Tag icon={<CheckCircleOutlined />} color="success">Performance Max</Tag>
          </Space>
        </div>

        {/* What you'll get section */}
        <Alert
          message={
            <Space>
              <StarOutlined style={{ color: '#faad14' }} />
              <strong>What You'll Get</strong>
            </Space>
          }
          description={
            <Row gutter={[16, 8]} style={{ marginTop: 8 }}>
              <Col xs={24} sm={8}>
                <Space>
                  🔍 <Text><strong>Search Campaigns:</strong> Keyword groups with ≥500 monthly searches</Text>
                </Space>
              </Col>
              <Col xs={24} sm={8}>
                <Space>
                  🛒 <Text><strong>Shopping Campaigns:</strong> Optimized CPC bids and product targeting</Text>
                </Space>
              </Col>
              <Col xs={24} sm={8}>
                <Space>
                  🎯 <Text><strong>Performance Max:</strong> AI-driven campaign themes and assets</Text>
                </Space>
              </Col>
            </Row>
          }
          type="success"
          showIcon
          style={{
            marginBottom: 32,
            borderRadius: 8,
            border: '1px solid #b7eb8f'
          }}
        />

        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          size="large"
          requiredMark={false}
          initialValues={{
            target_roas: 3.0,
            target_location: 'United States',
            business_category: 'ecommerce',
            monthly_budget: 1000
          }}
        >
          <Divider orientation="left" style={{ fontSize: 16, fontWeight: 600, color: '#1890ff' }}>
            <BulbOutlined /> Step 1: Basic Information
          </Divider>
          
          <Row gutter={[24, 0]}>
            {/* Brand URL */}
            <Col xs={24}>
              <Form.Item
                name="brand_url"
                label={
                  <Space>
                    <GlobalOutlined style={{ color: '#1890ff' }} />
                    <span style={{ fontWeight: 600, fontSize: 16 }}>Your Website URL</span>
                    <Tooltip title="We'll analyze your website to understand your products, services, and target audience for better keyword targeting">
                      <InfoCircleOutlined style={{ color: '#999' }} />
                    </Tooltip>
                  </Space>
                }
                rules={[
                  { required: true, message: 'Please enter your website URL' },
                  { type: 'url', message: 'Please enter a valid URL starting with http:// or https://' }
                ]}
                extra="We'll analyze your website content to generate relevant keywords and ad copy"
              >
                <Input
                  placeholder="https://www.example.com"
                  prefix={<GlobalOutlined style={{ color: '#999' }} />}
                  style={{ borderRadius: 8, height: 52, fontSize: 16 }}
                />
              </Form.Item>
            </Col>

            {/* Business Category */}
            <Col xs={24} lg={12}>
              <Form.Item
                name="business_category"
                label={
                  <Space>
                    <AimOutlined style={{ color: '#1890ff' }} />
                    <span style={{ fontWeight: 600, fontSize: 16 }}>Business Category</span>
                    <Tooltip title="This helps us optimize campaigns for your industry and target the right audience">
                      <InfoCircleOutlined style={{ color: '#999' }} />
                    </Tooltip>
                  </Space>
                }
                rules={[{ required: true, message: 'Please select your business category' }]}
                extra="Choose the category that best describes your primary business"
              >
                <Select
                  placeholder="Select your business category"
                  style={{ height: 52, borderRadius: 8 }}
                  showSearch
                  optionFilterProp="children"
                  size="large"
                >
                  {businessTypes.map(type => (
                    <Option key={type.value} value={type.value}>
                      <div style={{ padding: '8px 0' }}>
                        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 4 }}>
                          <span style={{ fontSize: 18, marginRight: 8 }}>{type.icon}</span>
                          <span style={{ fontWeight: 600 }}>{type.label}</span>
                        </div>
                        <div style={{ fontSize: 12, color: '#666', marginLeft: 26 }}>{type.desc}</div>
                        <div style={{ fontSize: 11, color: '#999', marginLeft: 26, fontStyle: 'italic' }}>
                          e.g., {type.examples}
                        </div>
                      </div>
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>

            {/* Target Location */}
            <Col xs={24} lg={12}>
              <Form.Item
                name="target_location"
                label={
                  <Space>
                    <GlobalOutlined style={{ color: '#1890ff' }} />
                    <span style={{ fontWeight: 600, fontSize: 16 }}>Target Location</span>
                    <Tooltip title="Primary geographic market where you want to show your ads">
                      <InfoCircleOutlined style={{ color: '#999' }} />
                    </Tooltip>
                  </Space>
                }
                rules={[{ required: true, message: 'Please enter your target location' }]}
                extra="Country, state, or city where you want to reach customers"
              >
                <Select
                  placeholder="Select or type your target location"
                  style={{ height: 52, borderRadius: 8 }}
                  showSearch
                  size="large"
                  options={[
                    { value: 'United States', label: '🇺🇸 United States' },
                    { value: 'Canada', label: '🇨🇦 Canada' },
                    { value: 'United Kingdom', label: '🇬🇧 United Kingdom' },
                    { value: 'Australia', label: '🇦🇺 Australia' },
                    { value: 'Germany', label: '🇩🇪 Germany' },
                    { value: 'France', label: '🇫🇷 France' },
                    { value: 'Japan', label: '🇯🇵 Japan' },
                    { value: 'Other', label: '🌍 Other Location' }
                  ]}
                />
              </Form.Item>
            </Col>
          </Row>

          <Divider orientation="left" style={{ fontSize: 16, fontWeight: 600, color: '#1890ff', marginTop: 32 }}>
            <BulbOutlined /> Step 2: Campaign Settings
          </Divider>
                      <InfoCircleOutlined style={{ color: '#999' }} />
                    </Tooltip>
                  </Space>
                }
                rules={[{ required: true, message: 'Please select your business category' }]}
              >
                <Select
                  placeholder="Select business category"
                  style={{ height: 48, borderRadius: 8 }}
                  showSearch
                  optionFilterProp="children"
                >
                  {businessTypes.map(type => (
                    <Option key={type.value} value={type.value}>
                      <Space>
                        <span>{type.icon}</span>
                        <span>{type.label}</span>
                      </Space>
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>

            {/* Competitor URLs */}
            <Col xs={24}>
              <Form.Item
                name="competitor_urls"
                label={
                  <Space>
                    <RocketOutlined style={{ color: '#1890ff' }} />
                    <span style={{ fontWeight: 600 }}>Competitor URLs (Optional)</span>
                    <Tooltip title="Enter competitor website URLs for competitive analysis (one per line)">
                      <InfoCircleOutlined style={{ color: '#999' }} />
                    </Tooltip>
                  </Space>
                }
              >
                <Input.TextArea
                  rows={3}
                  placeholder="https://competitor1.com&#10;https://competitor2.com&#10;https://competitor3.com"
                  style={{ borderRadius: 8 }}
                />
              </Form.Item>
            </Col>

            {/* Target Location */}
            <Col xs={24} lg={12}>
              <Form.Item
                name="target_location"
                label={
                  <Space>
                    <GlobalOutlined style={{ color: '#1890ff' }} />
                    <span style={{ fontWeight: 600 }}>Target Location</span>
                    <Tooltip title="Primary geographic market for your campaigns">
                      <InfoCircleOutlined style={{ color: '#999' }} />
                    </Tooltip>
                  </Space>
                }
                rules={[{ required: true, message: 'Please enter target location' }]}
              >
                <Input
                  placeholder="United States"
                  style={{ borderRadius: 8, height: 48 }}
                />
              </Form.Item>
            </Col>

            {/* Monthly Budget */}
            <Col xs={24} lg={12}>
              <Form.Item
                name="monthly_budget"
                label={
                  <Space>
                    <DollarOutlined style={{ color: '#1890ff' }} />
                    <span style={{ fontWeight: 600 }}>Monthly Budget (USD)</span>
                    <Tooltip title="Enter your monthly advertising budget in USD for optimized bidding strategies">
                      <InfoCircleOutlined style={{ color: '#999' }} />
                    </Tooltip>
                  </Space>
                }
                rules={[
                  { required: true, message: 'Please enter your monthly budget' },
                  { type: 'number', min: 100, message: 'Minimum budget is $100' }
                ]}
              >
                <InputNumber
                  placeholder="Enter monthly budget"
                  style={{ width: '100%', height: 48, borderRadius: 8 }}
                  min={100}
                  max={1000000}
                  step={100}
                  formatter={value => `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                  parser={value => value.replace(/\$\s?|(,*)/g, '')}
                />
              </Form.Item>
            </Col>

            {/* Target ROAS */}
            <Col xs={24} lg={12}>
              <Form.Item
                name="target_roas"
                label={
                  <Space>
                    <CheckCircleOutlined style={{ color: '#1890ff' }} />
                    <span style={{ fontWeight: 600 }}>Target ROAS (Return on Ad Spend)</span>
                    <Tooltip title="Target Return on Ad Spend ratio (default: 3.0 = 300% return)">
                      <InfoCircleOutlined style={{ color: '#999' }} />
                    </Tooltip>
                  </Space>
                }
              >
                <InputNumber
                  placeholder="3.0"
                  style={{ width: '100%', height: 48, borderRadius: 8 }}
                  min={1}
                  max={20}
                  step={0.1}
                  formatter={value => `${value}x`}
                  parser={value => value.replace('x', '')}
                />
              </Form.Item>
            </Col>
          </Row>

          <Divider style={{ margin: '32px 0' }} />

          {/* Features highlights */}
          <Row gutter={[16, 16]} style={{ marginBottom: 32 }}>
            <Col xs={24} sm={8}>
              <Card size="small" style={{ textAlign: 'center', borderRadius: 8 }}>
                <Space direction="vertical" size={4}>
                  <Text style={{ fontSize: 20 }}>🔍</Text>
                  <Text strong>Search Campaigns</Text>
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    Keyword groups with ≥500 volume
                  </Text>
                </Space>
              </Card>
            </Col>
            <Col xs={24} sm={8}>
              <Card size="small" style={{ textAlign: 'center', borderRadius: 8 }}>
                <Space direction="vertical" size={4}>
                  <Text style={{ fontSize: 20 }}>🛒</Text>
                  <Text strong>Shopping Campaigns</Text>
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    Optimized CPC bidding
                  </Text>
                </Space>
              </Card>
            </Col>
            <Col xs={24} sm={8}>
              <Card size="small" style={{ textAlign: 'center', borderRadius: 8 }}>
                <Space direction="vertical" size={4}>
                  <Text style={{ fontSize: 20 }}>⚡</Text>
                  <Text strong>Performance Max</Text>
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    AI-driven campaign themes
                  </Text>
                </Space>
              </Card>
            </Col>
          </Row>

          {/* Submit button */}
          <Form.Item style={{ marginBottom: 0, textAlign: 'center' }}>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading || isSubmitting}
              size="large"
              style={{
                height: 56,
                borderRadius: 8,
                fontWeight: 600,
                fontSize: 16,
                minWidth: 200,
                background: 'linear-gradient(135deg, #1890ff, #096dd9)',
                border: 'none',
                boxShadow: '0 4px 12px rgba(24, 144, 255, 0.3)'
              }}
              icon={<RocketOutlined />}
            >
              {loading || isSubmitting ? 'Starting Generation...' : 'Generate SEM Campaigns'}
            </Button>
          </Form.Item>

          <div style={{ textAlign: 'center', marginTop: 16 }}>
            <Text type="secondary" style={{ fontSize: 12 }}>
              🔒 Powered by Google Keyword Planner API & OpenAI GPT-4
            </Text>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default InputForm;
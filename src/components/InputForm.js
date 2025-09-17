import React from 'react';
import { Form, Input, InputNumber, Button, Row, Col, Card, Typography } from 'antd';
import { GlobalOutlined, DollarOutlined, EnvironmentOutlined, ShopOutlined } from '@ant-design/icons';

const { Title } = Typography;
const { TextArea } = Input;

const InputForm = ({ onSubmit, loading }) => {
  const [form] = Form.useForm();

  const handleSubmit = (values) => {
    onSubmit(values);
  };

  return (
    <Card>
      <Title level={2}>Campaign Configuration</Title>
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        initialValues={{
          targetRoas: 3.0,
          businessCategory: 'E-commerce',
          monthlyBudget: 4500,
        }}
      >
        <Row gutter={24}>
          <Col span={12}>
            <Card size="small" title={<><GlobalOutlined /> Website Information</>}>
              <Form.Item
                name="brandWebsite"
                label="Brand Website URL"
                rules={[
                  { required: true, message: 'Please enter your brand website URL' },
                  { type: 'url', message: 'Please enter a valid URL' }
                ]}
              >
                <Input placeholder="https://yourbrand.com" />
              </Form.Item>

              <Form.Item
                name="competitorWebsite"
                label="Competitor Website URL"
                rules={[
                  { type: 'url', message: 'Please enter a valid URL' }
                ]}
              >
                <Input placeholder="https://competitor.com" />
              </Form.Item>

              <Form.Item
                name="businessCategory"
                label="Business Category"
                rules={[{ required: true, message: 'Please enter your business category' }]}
              >
                <Input placeholder="E-commerce, Local Service, SaaS, etc." />
              </Form.Item>
            </Card>
          </Col>

          <Col span={12}>
            <Card size="small" title={<><EnvironmentOutlined /> Location & Targeting</>}>
              <Form.Item
                name="locations"
                label="Service Locations"
                rules={[{ required: true, message: 'Please enter at least one location' }]}
              >
                <TextArea 
                  rows={4}
                  placeholder="United States&#10;New York&#10;California"
                />
              </Form.Item>

              <Form.Item
                name="targetRoas"
                label="Target ROAS (Return on Ad Spend)"
                rules={[{ required: true, message: 'Please enter target ROAS' }]}
              >
                <InputNumber
                  min={0.1}
                  max={20}
                  step={0.1}
                  style={{ width: '100%' }}
                  placeholder="3.0"
                />
              </Form.Item>
            </Card>
          </Col>
        </Row>

        <Row gutter={24} style={{ marginTop: 16 }}>
          <Col span={24}>
            <Card size="small" title={<><DollarOutlined /> Budget Allocation</>}>
              <Row gutter={16}>
                <Col span={6}>
                  <Form.Item
                    name="monthlyBudget"
                    label="Total Monthly Budget ($)"
                    rules={[{ required: true, message: 'Required' }]}
                  >
                    <InputNumber
                      min={300}
                      max={1500000}
                      style={{ width: '100%' }}
                      placeholder="4500"
                      formatter={value => `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                      parser={value => value.replace(/\$\s?|(,*)/g, '')}
                    />
                  </Form.Item>
                </Col>

                <Col span={6}>
                  <Form.Item
                    name="shoppingBudget"
                    label="Shopping Ads Budget ($)"
                    rules={[{ required: true, message: 'Required' }]}
                  >
                    <InputNumber
                      min={0}
                      style={{ width: '100%' }}
                      placeholder="1000"
                      formatter={value => `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                      parser={value => value.replace(/\$\s?|(,*)/g, '')}
                    />
                  </Form.Item>
                </Col>

                <Col span={6}>
                  <Form.Item
                    name="searchBudget"
                    label="Search Ads Budget ($)"
                    rules={[{ required: true, message: 'Required' }]}
                  >
                    <InputNumber
                      min={0}
                      style={{ width: '100%' }}
                      placeholder="2000"
                      formatter={value => `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                      parser={value => value.replace(/\$\s?|(,*)/g, '')}
                    />
                  </Form.Item>
                </Col>

                <Col span={6}>
                  <Form.Item
                    name="pmaxBudget"
                    label="Performance Max Budget ($)"
                    rules={[{ required: true, message: 'Required' }]}
                  >
                    <InputNumber
                      min={0}
                      style={{ width: '100%' }}
                      placeholder="1500"
                      formatter={value => `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                      parser={value => value.replace(/\$\s?|(,*)/g, '')}
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Card>
          </Col>
        </Row>

        <Form.Item style={{ marginTop: 24, textAlign: 'center' }}>
          <Button
            type="primary"
            htmlType="submit"
            size="large"
            loading={loading}
            icon={<ShopOutlined />}
            style={{ minWidth: 200 }}
          >
            Generate Campaign Plan
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default InputForm;
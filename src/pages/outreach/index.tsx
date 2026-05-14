import { useState } from 'react'
import { Card, Table, Button, Tag, Space, Steps, Modal, Form, Input, Select, DatePicker, Progress, Badge } from 'antd'
import { PlusOutlined, EyeOutlined, SendOutlined, CheckCircleOutlined, ClockCircleOutlined, CloseCircleOutlined } from '@ant-design/icons'
import type { ColumnsType } from 'antd/es/table'
import dayjs from 'dayjs'

const { RangePicker } = DatePicker

interface OutreachCampaign {
  key: string
  id: string
  name: string
  category: string
  targetCount: number
  sentCount: number
  repliedCount: number
  acceptedCount: number
  status: 'draft' | 'sending' | 'completed'
  createTime: string
  creator: string
}

const mockCampaigns: OutreachCampaign[] = [
  {
    key: '1',
    id: 'OUT001',
    name: '美妆品类夏季推广',
    category: '美妆护肤',
    targetCount: 120,
    sentCount: 80,
    repliedCount: 25,
    acceptedCount: 12,
    status: 'sending',
    createTime: '2026-05-01',
    creator: 'Alice',
  },
  {
    key: '2',
    id: 'OUT002',
    name: '3C新品发布邀请',
    category: '3C科技',
    targetCount: 85,
    sentCount: 85,
    repliedCount: 32,
    acceptedCount: 15,
    status: 'completed',
    createTime: '2026-04-15',
    creator: 'Bob',
  },
  {
    key: '3',
    id: 'OUT003',
    name: '服饰新品体验活动',
    category: '服饰时尚',
    targetCount: 60,
    sentCount: 0,
    repliedCount: 0,
    acceptedCount: 0,
    status: 'draft',
    createTime: '2026-05-12',
    creator: 'Charlie',
  },
]

const mockTemplates = [
  { id: 'tpl1', name: '标准合作邀请', subject: '合作邀请 - {达人名}' },
  { id: 'tpl2', name: '产品体验邀请', subject: '免费产品体验邀请' },
  { id: 'tpl3', name: '节日活动邀请', subject: '{节日}特别活动邀请' },
]

export default function Outreach() {
  const [activeTab, setActiveTab] = useState('campaigns')
  const [createModalVisible, setCreateModalVisible] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [form] = Form.useForm()

  const columns: ColumnsType<OutreachCampaign> = [
    { title: '活动ID', dataIndex: 'id', key: 'id', width: 100 },
    { title: '活动名称', dataIndex: 'name', key: 'name', width: 200 },
    { title: '品类', dataIndex: 'category', key: 'category', width: 100 },
    { title: '目标数量', dataIndex: 'targetCount', key: 'targetCount', width: 90 },
    { title: '已发送', dataIndex: 'sentCount', key: 'sentCount', width: 80 },
    { title: '已回复', dataIndex: 'repliedCount', key: 'repliedCount', width: 80 },
    { title: '已接受', dataIndex: 'acceptedCount', key: 'acceptedCount', width: 80 },
    {
      title: '进度',
      key: 'progress',
      width: 120,
      render: (_, record) => (
        <Progress
          percent={Math.round((record.sentCount / record.targetCount) * 100)}
          size="small"
          strokeColor="#0ea5e9"
        />
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: string) => {
        const config = {
          draft: { color: 'default', label: '草稿', icon: <ClockCircleOutlined /> },
          sending: { color: 'processing', label: '发送中', icon: <SendOutlined /> },
          completed: { color: 'success', label: '已完成', icon: <CheckCircleOutlined /> },
        }[status]
        return <Badge status={config.color as any} text={config.label} />
      },
    },
    { title: '创建时间', dataIndex: 'createTime', key: 'createTime', width: 100 },
    { title: '创建人', dataIndex: 'creator', key: 'creator', width: 80 },
    {
      title: '操作',
      key: 'action',
      width: 150,
      render: () => (
        <Space>
          <Button type="link" size="small" icon={<EyeOutlined />}>查看</Button>
          <Button type="link" size="small" icon={<SendOutlined />}>发送</Button>
        </Space>
      ),
    },
  ]

  const templateColumns: ColumnsType<typeof mockTemplates[0]> = [
    { title: '模板ID', dataIndex: 'id', key: 'id', width: 100 },
    { title: '模板名称', dataIndex: 'name', key: 'name', width: 150 },
    { title: '邮件主题', dataIndex: 'subject', key: 'subject' },
    {
      title: '操作',
      key: 'action',
      width: 120,
      render: () => (
        <Space>
          <Button type="link" size="small">编辑</Button>
          <Button type="link" size="small">复制</Button>
        </Space>
      ),
    },
  ]

  const steps = [
    { title: '选择目标', description: '选择品类/达人' },
    { title: '选择模板', description: '选择触达模板' },
    { title: '设置参数', description: '发送时间和参数' },
    { title: '确认发送', description: '预览并确认' },
  ]

  return (
    <div className="space-y-4">
      {/* Tab切换 */}
      <Card bordered={false} className="shadow-sm">
        <div className="flex gap-4 mb-4 border-b pb-4">
          <Button
            type={activeTab === 'campaigns' ? 'primary' : 'default'}
            onClick={() => setActiveTab('campaigns')}
          >
            触达活动
          </Button>
          <Button
            type={activeTab === 'templates' ? 'primary' : 'default'}
            onClick={() => setActiveTab('templates')}
          >
            消息模板
          </Button>
          <Button
            type={activeTab === 'tracking' ? 'primary' : 'default'}
            onClick={() => setActiveTab('tracking')}
          >
            状态追踪
          </Button>
        </div>

        {activeTab === 'campaigns' && (
          <>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-medium m-0">触达活动列表</h2>
              <Button type="primary" icon={<PlusOutlined />} onClick={() => setCreateModalVisible(true)}>
                创建触达活动
              </Button>
            </div>
            <Table columns={columns} dataSource={mockCampaigns} pagination={false} size="middle" />
          </>
        )}

        {activeTab === 'templates' && (
          <>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-medium m-0">消息模板列表</h2>
              <Button type="primary" icon={<PlusOutlined />}>添加模板</Button>
            </div>
            <Table columns={templateColumns} dataSource={mockTemplates} pagination={false} size="middle" />
          </>
        )}

        {activeTab === 'tracking' && (
          <>
            <div className="mb-4">
              <h2 className="text-lg font-medium m-0">触达状态追踪</h2>
            </div>
            <div className="grid grid-cols-4 gap-4">
              <Card size="small">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-500">156</div>
                  <div className="text-gray-500">待发送</div>
                </div>
              </Card>
              <Card size="small">
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-500">89</div>
                  <div className="text-gray-500">已发送</div>
                </div>
              </Card>
              <Card size="small">
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-500">32</div>
                  <div className="text-gray-500">已回复</div>
                </div>
              </Card>
              <Card size="small">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-500">18</div>
                  <div className="text-gray-500">已接受</div>
                </div>
              </Card>
            </div>
          </>
        )}
      </Card>

      {/* 创建活动模态框 */}
      <Modal
        title="创建触达活动"
        open={createModalVisible}
        onCancel={() => {
          setCreateModalVisible(false)
          setCurrentStep(0)
        }}
        footer={null}
        width={700}
      >
        <Steps current={currentStep} items={steps} className="mb-6" />
        <Form form={form} layout="vertical">
          {currentStep === 0 && (
            <>
              <Form.Item label="选择品类" name="category">
                <Select placeholder="请选择目标品类">
                  <Select.Option value="beauty">美妆护肤</Select.Option>
                  <Select.Option value="fashion">服饰时尚</Select.Option>
                  <Select.Option value="tech">3C科技</Select.Option>
                  <Select.Option value="home">家居生活</Select.Option>
                </Select>
              </Form.Item>
              <Form.Item label="达人筛选条件">
                <Space direction="vertical" className="w-full">
                  <Space>
                    <span>粉丝量级：</span>
                    <Select placeholder="选择粉丝量级" style={{ width: 150 }}>
                      <Select.Option value="1">1万以下</Select.Option>
                      <Select.Option value="1-10">1-10万</Select.Option>
                      <Select.Option value="10-50">10-50万</Select.Option>
                      <Select.Option value="50+">50万以上</Select.Option>
                    </Select>
                  </Space>
                  <Space>
                    <span>互动率：</span>
                    <Input placeholder="最低互动率%" style={{ width: 100 }} />
                  </Space>
                </Space>
              </Form.Item>
            </>
          )}
          {currentStep === 1 && (
            <Form.Item label="选择消息模板" name="template">
              <Space direction="vertical" className="w-full">
                {mockTemplates.map((tpl) => (
                  <Card key={tpl.id} size="small" className="cursor-pointer hover:border-primary">
                    <div className="font-medium">{tpl.name}</div>
                    <div className="text-gray-500 text-sm">{tpl.subject}</div>
                  </Card>
                ))}
              </Space>
            </Form.Item>
          )}
          {currentStep === 2 && (
            <>
              <Form.Item label="发送时间" name="sendTime">
                <RangePicker showTime className="w-full" />
              </Form.Item>
              <Form.Item label="发送间隔（分钟）" name="interval">
                <Input type="number" placeholder="每封邮件间隔" />
              </Form.Item>
            </>
          )}
          {currentStep === 3 && (
            <div className="text-center py-8">
              <div className="text-lg mb-4">确认创建触达活动？</div>
              <div className="text-gray-500">
                目标：<strong>120</strong> 位达人<br />
                模板：<strong>标准合作邀请</strong>
              </div>
            </div>
          )}
          <div className="flex justify-between mt-6">
            <Button onClick={() => setCurrentStep(Math.max(0, currentStep - 1))} disabled={currentStep === 0}>
              上一步
            </Button>
            <Button type="primary" onClick={() => {
              if (currentStep < 3) {
                setCurrentStep(currentStep + 1)
              } else {
                setCreateModalVisible(false)
                setCurrentStep(0)
              }
            }}>
              {currentStep === 3 ? '确认创建' : '下一步'}
            </Button>
          </div>
        </Form>
      </Modal>
    </div>
  )
}

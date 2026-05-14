import { useState } from 'react'
import { Card, Table, Button, Tag, Space, Tabs, Badge, Progress, Avatar, Modal, Form, Input, Select, DatePicker } from 'antd'
import { PlusOutlined, EyeOutlined, CheckOutlined, CloseOutlined, EditOutlined, CalendarOutlined } from '@ant-design/icons'
import type { ColumnsType } from 'antd/es/table'
import dayjs from 'dayjs'

const { RangePicker } = DatePicker

interface ContentTask {
  key: string
  id: string
  influencer: string
  influencerAvatar: string
  platform: string
  content: string
  deadline: string
  status: 'pending' | 'reviewing' | 'approved' | 'published' | 'rejected'
  submitTime?: string
  brand: string
}

const mockContentTasks: ContentTask[] = [
  {
    key: '1',
    id: 'CNT001',
    influencer: '@beauty_guru',
    influencerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
    platform: 'Instagram',
    content: '品牌精华液测评视频',
    deadline: '2026-05-20',
    status: 'pending',
    brand: '某护肤品牌',
  },
  {
    key: '2',
    id: 'CNT002',
    influencer: '@fashion_blogger',
    influencerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka',
    platform: 'Instagram',
    content: '新品连衣裙穿搭分享',
    deadline: '2026-05-18',
    status: 'reviewing',
    submitTime: '2026-05-15',
    brand: '某时尚品牌',
  },
  {
    key: '3',
    id: 'CNT003',
    influencer: '@tech_reviewer',
    influencerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Molly',
    platform: 'Facebook',
    content: '无线耳机深度测评',
    deadline: '2026-05-16',
    status: 'approved',
    submitTime: '2026-05-14',
    brand: '某科技品牌',
  },
  {
    key: '4',
    id: 'CNT004',
    influencer: '@lifestyle_creator',
    influencerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Scarlett',
    platform: 'Instagram',
    content: '家居用品开箱视频',
    deadline: '2026-05-14',
    status: 'published',
    submitTime: '2026-05-12',
    brand: '某家居品牌',
  },
  {
    key: '5',
    id: 'CNT005',
    influencer: '@fitness_influencer',
    influencerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Shadow',
    platform: 'Instagram',
    content: '运动内衣产品测评',
    deadline: '2026-05-22',
    status: 'rejected',
    submitTime: '2026-05-10',
    brand: '某运动品牌',
  },
]

export default function Content() {
  const [activeTab, setActiveTab] = useState('tasks')
  const [createModalVisible, setCreateModalVisible] = useState(false)
  const [reviewModalVisible, setReviewModalVisible] = useState(false)
  const [selectedTask, setSelectedTask] = useState<ContentTask | null>(null)

  const getStatusConfig = (status: string) => {
    const config: Record<string, { color: string; label: string }> = {
      pending: { color: 'default', label: '待创作' },
      reviewing: { color: 'processing', label: '审核中' },
      approved: { color: 'success', label: '已通过' },
      published: { color: 'success', label: '已发布' },
      rejected: { color: 'error', label: '已驳回' },
    }
    return config[status] || config.pending
  }

  const columns: ColumnsType<ContentTask> = [
    {
      title: '达人',
      key: 'influencer',
      width: 200,
      render: (_, record) => (
        <div className="flex items-center gap-2">
          <Avatar src={record.influencerAvatar} size="small" />
          <span>{record.influencer}</span>
        </div>
      ),
    },
    { title: '任务ID', dataIndex: 'id', key: 'id', width: 100 },
    { title: '品牌', dataIndex: 'brand', key: 'brand', width: 120 },
    { title: '平台', dataIndex: 'platform', key: 'platform', width: 100 },
    { title: '内容要求', dataIndex: 'content', key: 'content' },
    { title: '截止日期', dataIndex: 'deadline', key: 'deadline', width: 100 },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: string) => {
        const config = getStatusConfig(status)
        return <Badge status={config.color as any} text={config.label} />
      },
    },
    {
      title: '操作',
      key: 'action',
      width: 150,
      render: (_, record) => (
        <Space>
          <Button type="link" size="small" icon={<EyeOutlined />}>查看</Button>
          {record.status === 'reviewing' && (
            <Button type="link" size="small" onClick={() => {
              setSelectedTask(record)
              setReviewModalVisible(true)
            }}>审核</Button>
          )}
        </Space>
      ),
    },
  ]

  const statusCounts = {
    pending: mockContentTasks.filter((t) => t.status === 'pending').length,
    reviewing: mockContentTasks.filter((t) => t.status === 'reviewing').length,
    approved: mockContentTasks.filter((t) => t.status === 'approved' || t.status === 'published').length,
    rejected: mockContentTasks.filter((t) => t.status === 'rejected').length,
  }

  return (
    <div className="space-y-4">
      {/* 状态统计 */}
      <div className="grid grid-cols-4 gap-4">
        <Card size="small">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-400">{statusCounts.pending}</div>
            <div className="text-gray-500">待创作</div>
          </div>
        </Card>
        <Card size="small">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-500">{statusCounts.reviewing}</div>
            <div className="text-gray-500">审核中</div>
          </div>
        </Card>
        <Card size="small">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-500">{statusCounts.approved}</div>
            <div className="text-gray-500">已通过/已发布</div>
          </div>
        </Card>
        <Card size="small">
          <div className="text-center">
            <div className="text-2xl font-bold text-red-500">{statusCounts.rejected}</div>
            <div className="text-gray-500">已驳回</div>
          </div>
        </Card>
      </div>

      <Card bordered={false} className="shadow-sm">
        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          items={[
            { key: 'tasks', label: '内容任务' },
            { key: 'calendar', label: '发布排期' },
            { key: 'templates', label: 'Brief模板' },
          ]}
        />

        {activeTab === 'tasks' && (
          <>
            <div className="flex justify-between items-center mb-4">
              <Space>
                <Button type={activeTab === 'tasks' ? 'primary' : 'default'}>全部</Button>
              </Space>
              <Button type="primary" icon={<PlusOutlined />} onClick={() => setCreateModalVisible(true)}>
                创建内容任务
              </Button>
            </div>
            <Table columns={columns} dataSource={mockContentTasks} pagination={false} size="middle" />
          </>
        )}

        {activeTab === 'calendar' && (
          <div className="text-center py-16 text-gray-400">
            <CalendarOutlined className="text-4xl mb-4" />
            <div>日历视图 - 显示各达人的内容发布时间</div>
          </div>
        )}

        {activeTab === 'templates' && (
          <div className="text-center py-16 text-gray-400">
            <EditOutlined className="text-4xl mb-4" />
            <div>内容Brief模板管理</div>
          </div>
        )}
      </Card>

      {/* 创建任务模态框 */}
      <Modal
        title="创建内容任务"
        open={createModalVisible}
        onCancel={() => setCreateModalVisible(false)}
        footer={null}
        width={600}
      >
        <Form layout="vertical">
          <Form.Item label="选择达人" required>
            <Select placeholder="搜索并选择达人">
              <Select.Option value="inf1">@beauty_guru</Select.Option>
              <Select.Option value="inf2">@fashion_blogger</Select.Option>
              <Select.Option value="inf3">@tech_reviewer</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item label="发布平台" required>
            <Select placeholder="选择平台">
              <Select.Option value="instagram">Instagram</Select.Option>
              <Select.Option value="facebook">Facebook</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item label="内容要求" required>
            <Input.TextArea rows={4} placeholder="描述内容创作要求..." />
          </Form.Item>
          <Form.Item label="截止日期">
            <DatePicker className="w-full" />
          </Form.Item>
          <Form.Item label="上传素材">
            <Button>上传图片/视频素材</Button>
          </Form.Item>
          <div className="flex justify-end gap-2">
            <Button onClick={() => setCreateModalVisible(false)}>取消</Button>
            <Button type="primary" onClick={() => setCreateModalVisible(false)}>创建</Button>
          </div>
        </Form>
      </Modal>

      {/* 审核模态框 */}
      <Modal
        title="内容审核"
        open={reviewModalVisible}
        onCancel={() => setReviewModalVisible(false)}
        footer={null}
        width={600}
      >
        {selectedTask && (
          <div className="space-y-4">
            <div className="p-4 bg-gray-50 rounded">
              <div className="font-medium mb-2">内容要求</div>
              <div className="text-gray-600">{selectedTask.content}</div>
            </div>
            <div className="p-4 bg-gray-50 rounded">
              <div className="font-medium mb-2">达人提交内容</div>
              <div className="text-gray-600">[内容预览区域]</div>
            </div>
            <Form layout="vertical">
              <Form.Item label="审核意见">
                <Input.TextArea rows={3} placeholder="输入审核意见..." />
              </Form.Item>
            </Form>
            <div className="flex justify-end gap-2">
              <Button danger icon={<CloseOutlined />}>驳回</Button>
              <Button type="primary" icon={<CheckOutlined />}>通过</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  Card,
  Tabs,
  Button,
  Avatar,
  Tag,
  Descriptions,
  Space,
  Row,
  Col,
  Statistic,
  Timeline,
  Badge,
  Table,
  DescriptionsProps,
  Divider,
} from 'antd'
import {
  MailOutlined,
  MessageOutlined,
  SendOutlined,
  PayCircleOutlined,
  EnvironmentOutlined,
  EditOutlined,
  PlusOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  ClockCircleOutlined,
  CloseCircleOutlined,
} from '@ant-design/icons'

// Mock 数据
const mockInfluencer = {
  id: 'INF001',
  name: '@beauty_guru',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
  platforms: ['Instagram', 'Facebook'],
  category: '美妆护肤',
  followers: 125000,
  engagementRate: 5.2,
  country: '美国',
  region: '加利福尼亚州',
  handler: 'Alice',
  cooperationStatus: '已合作',
  teamContactStatus: '已建联',
  contactStatus: '已建联',
  lastReachTime: '2026-05-10',
  lastReachMember: 'Alice',
  lastReplyTime: '2026-05-11',
  lastReplyMember: 'Alice',
  email: 'beauty.guru@example.com',
  phone: '+1 234 567 8900',
  address: '123 Beauty Street, LA, California, USA',
  quote: '一个YouTube视频: USD 500',
  tags: ['高转化', '头部达人', '美妆专家'],
}

const mockMailLogs = [
  { id: 1, subject: '合作邀请函', date: '2026-05-10', status: '已发送', content: 'Dear @beauty_guru, 我们想邀请您参与...' },
  { id: 2, subject: '产品寄送确认', date: '2026-05-08', status: '已回复', content: '已收到您的确认，感谢...' },
]

const mockLogistics = [
  { id: '1ZAW84250498406643', date: '2024-12-04', status: '成功签收', product: '品牌礼盒 x2' },
  { id: 'SF1823800224031', date: '2024-07-09', status: '未能查到单号', product: '样品包裹' },
  { id: '92001903435370166245584056', date: '2024-07-24', status: '成功签收', product: '产品样品' },
]

const mockPayments = [
  { id: 1, type: 'YouTube视频合作', amount: 'USD 500', status: '待支付', date: '2026-05-12' },
  { id: 2, type: 'Instagram Stories推广', amount: 'USD 200', status: '已支付', date: '2026-04-28' },
]

const mockActivities = [
  { id: 1, type: '邮件', title: '发送合作邀请', time: '2026-05-10 14:30', operator: 'Alice' },
  { id: 2, type: '物流', title: '产品已签收', time: '2024-12-06 10:20', operator: '系统' },
  { id: 3, type: '内容', title: 'Instagram内容发布', time: '2024-11-15 09:00', operator: 'beauty_guru' },
  { id: 4, type: '支付', title: '支付首款', time: '2024-11-10 16:00', operator: '财务' },
]

export default function InfluencerDetail() {
  const { id } = useParams()
  const [activeTab, setActiveTab] = useState('overview')

  const getStatusColor = (status: string) => {
    const colorMap: Record<string, string> = {
      '已发送': 'blue',
      '已回复': 'green',
      '成功签收': 'green',
      '未能查到单号': 'red',
      '待支付': 'orange',
      '已支付': 'green',
    }
    return colorMap[status] || 'default'
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case '成功签收':
      case '已回复':
      case '已支付':
        return <CheckCircleOutlined className="text-green-500" />
      case '未能查到单号':
      case '待支付':
        return <ClockCircleOutlined className="text-orange-500" />
      default:
        return <ClockCircleOutlined />
    }
  }

  const tabItems = [
    { key: 'overview', label: '总览' },
    { key: 'timeline', label: '动态' },
  ]

  return (
    <div className="space-y-4">
      {/* 顶部信息栏 */}
      <Card bordered={false} className="shadow-sm">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <Avatar src={mockInfluencer.avatar} size={80} />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold m-0">{mockInfluencer.name}</h1>
                <Tag color="green">{mockInfluencer.cooperationStatus}</Tag>
              </div>
              <div className="text-gray-500 mt-1">
                ID: {mockInfluencer.id} | {mockInfluencer.country} · {mockInfluencer.region}
              </div>
              <Space className="mt-2">
                {mockInfluencer.platforms.map((p) => (
                  <Tag color={p === 'Instagram' ? 'magenta' : 'blue'} key={p}>{p}</Tag>
                ))}
                {mockInfluencer.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </Space>
            </div>
          </div>
          <Space>
            <Button icon={<MailOutlined />}>发邮件</Button>
            <Button icon={<MessageOutlined />}>发消息</Button>
            <Button icon={<EditOutlined />}>编辑</Button>
          </Space>
        </div>
      </Card>

      {/* Tab切换 */}
      <Card bordered={false} className="shadow-sm">
        <Tabs activeKey={activeTab} onChange={setActiveTab} items={tabItems} />

        {activeTab === 'overview' && (
          <Row gutter={24}>
            {/* 左侧：集成看板 */}
            <Col xs={24} lg={16}>
              {/* 邮件邀约 */}
              <Card title={<><MailOutlined className="mr-2" />邮件邀约</>} size="small" className="mb-4">
                {mockMailLogs.length === 0 ? (
                  <div className="text-center text-gray-400 py-8">
                    <MailOutlined className="text-3xl mb-2" />
                    <div>暂无数据</div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {mockMailLogs.map((mail) => (
                      <div key={mail.id} className="p-3 bg-gray-50 rounded">
                        <div className="flex justify-between items-start">
                          <div>
                            <div className="font-medium">{mail.subject}</div>
                            <div className="text-sm text-gray-500">{mail.date}</div>
                          </div>
                          <Tag color={getStatusColor(mail.status)}>{mail.status}</Tag>
                        </div>
                      </div>
                    ))}
                    <Button type="dashed" icon={<PlusOutlined />} block>新建邮件邀约</Button>
                  </div>
                )}
              </Card>

              {/* 物流追踪 */}
              <Card title={<><SendOutlined className="mr-2" />物流追踪</>} size="small" className="mb-4">
                <div className="space-y-3">
                  {mockLogistics.map((logistics) => (
                    <div key={logistics.id} className="p-3 bg-gray-50 rounded">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="font-medium text-sm">{logistics.id}</div>
                          <div className="text-xs text-gray-500">{logistics.date} 新建 · {logistics.product}</div>
                        </div>
                        <Tag color={getStatusColor(logistics.status)} icon={getStatusIcon(logistics.status)}>
                          {logistics.status}
                        </Tag>
                      </div>
                    </div>
                  ))}
                  <Button type="dashed" icon={<PlusOutlined />} block>新建物流追踪</Button>
                </div>
              </Card>

              {/* 营销活动 */}
              <Card title={<><Tag className="mr-2" />营销活动</>} size="small" className="mb-4">
                <div className="text-center text-gray-400 py-8">
                  <Tag className="text-3xl mb-2" />
                  <div>暂无关联的营销活动</div>
                </div>
                <Button type="dashed" icon={<PlusOutlined />} block>关联营销活动</Button>
              </Card>
            </Col>

            {/* 右侧：CRM状态面板 */}
            <Col xs={24} lg={8}>
              {/* CRM状态 */}
              <Card title={<><Badge className="mr-2" />CRM状态</>} size="small" className="mb-4">
                <Descriptions column={1} size="small">
                  <Descriptions.Item label="对接人">{mockInfluencer.handler}</Descriptions.Item>
                  <Descriptions.Item label="合作状态">
                    <Badge status="success" text={mockInfluencer.cooperationStatus} />
                  </Descriptions.Item>
                  <Descriptions.Item label="本人联系状态">
                    <Badge status="success" text={mockInfluencer.contactStatus} />
                  </Descriptions.Item>
                  <Descriptions.Item label="团队联系状态">
                    <Badge status="processing" text={mockInfluencer.teamContactStatus} />
                  </Descriptions.Item>
                  <Descriptions.Item label="最近触达时间">{mockInfluencer.lastReachTime}</Descriptions.Item>
                  <Descriptions.Item label="最近触达成员">{mockInfluencer.lastReachMember}</Descriptions.Item>
                  <Descriptions.Item label="最近回复时间">
                    {mockInfluencer.lastReplyTime === '-' ? '暂无数据' : mockInfluencer.lastReplyTime}
                  </Descriptions.Item>
                  <Descriptions.Item label="最近回复成员">
                    {mockInfluencer.lastReplyMember === '-' ? '暂无数据' : mockInfluencer.lastReplyMember}
                  </Descriptions.Item>
                </Descriptions>
              </Card>

              {/* 联系方式 */}
              <Card title={<><MessageOutlined className="mr-2" />联系方式</>} size="small" className="mb-4">
                <div className="space-y-3">
                  <div>
                    <div className="text-gray-500 text-sm">邮箱</div>
                    <div>{mockInfluencer.email}</div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-sm">电话</div>
                    <div>{mockInfluencer.phone}</div>
                  </div>
                  <Button type="link" icon={<EditOutlined />} className="p-0">编辑</Button>
                </div>
              </Card>

              {/* 报价 */}
              <Card title={<><PayCircleOutlined className="mr-2" />报价</>} size="small" className="mb-4">
                <div className="space-y-3">
                  <div>{mockInfluencer.quote}</div>
                  <Button type="link" icon={<EditOutlined />} className="p-0">编辑</Button>
                </div>
              </Card>

              {/* 地址 */}
              <Card title={<><EnvironmentOutlined className="mr-2" />地址</>} size="small" className="mb-4">
                <div className="space-y-3">
                  <div className="text-gray-600">{mockInfluencer.address}</div>
                  <Button type="link" icon={<EditOutlined />} className="p-0">编辑</Button>
                </div>
              </Card>

              {/* 付款 */}
              <Card title={<><PayCircleOutlined className="mr-2" />付款</>} size="small">
                {mockPayments.length === 0 ? (
                  <div className="text-center text-gray-400 py-4">暂无数据</div>
                ) : (
                  <div className="space-y-3">
                    {mockPayments.map((payment) => (
                      <div key={payment.id} className="p-3 bg-gray-50 rounded">
                        <div className="flex justify-between">
                          <div>
                            <div className="font-medium">{payment.type}</div>
                            <div className="text-sm text-gray-500">{payment.date}</div>
                          </div>
                          <div className="text-right">
                            <div className="font-medium">{payment.amount}</div>
                            <Tag color={getStatusColor(payment.status)} size="small">{payment.status}</Tag>
                          </div>
                        </div>
                      </div>
                    ))}
                    <Button type="link" icon={<EditOutlined />} className="p-0">编辑</Button>
                  </div>
                )}
              </Card>
            </Col>
          </Row>
        )}

        {activeTab === 'timeline' && (
          <Card size="small">
            <Timeline
              items={mockActivities.map((activity) => ({
                color: activity.type === '邮件' ? 'blue' : activity.type === '物流' ? 'green' : activity.type === '支付' ? 'orange' : 'purple',
                children: (
                  <div>
                    <div className="font-medium">
                      [{activity.type}] {activity.title}
                    </div>
                    <div className="text-sm text-gray-500">
                      {activity.time} · 操作人: {activity.operator}
                    </div>
                  </div>
                ),
              }))}
            />
          </Card>
        )}
      </Card>

      {/* 返回按钮 */}
      <div>
        <Link to="/influencers">
          <Button>← 返回达人列表</Button>
        </Link>
      </div>
    </div>
  )
}

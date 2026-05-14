import { useState } from 'react'
import { Card, Table, Input, Button, Select, Space, Tag, Avatar, Drawer, Badge, Tooltip, Row, Col, Statistic } from 'antd'
import { SearchOutlined, PlusOutlined, FilterOutlined, ExportOutlined, MessageOutlined, MailOutlined, PhoneOutlined } from '@ant-design/icons'
import type { ColumnsType } from 'antd/es/table'
import { Link } from 'react-router-dom'

const { Option } = Select

interface Influencer {
  key: string
  id: string
  name: string
  avatar: string
  platforms: string[]
  category: string
  followers: number
  engagementRate: number
  country: string
  handler: string
  cooperationStatus: string
  teamContactStatus: string
  contactStatus: string
  lastReachTime: string
  lastReachMember: string
  lastReplyTime: string
  lastReplyMember: string
  tags: string[]
}

const mockData: Influencer[] = [
  {
    key: '1',
    id: 'INF001',
    name: '@emma_beauty',
    avatar: '#FF6B6B',
    platforms: ['Instagram', 'TikTok', 'YouTube'],
    category: '美妆护肤',
    followers: 2850000,
    engagementRate: 6.8,
    country: '美国',
    handler: 'Alice',
    cooperationStatus: '已合作',
    teamContactStatus: '已建联',
    contactStatus: '已建联',
    lastReachTime: '2026-05-10',
    lastReachMember: 'Alice',
    lastReplyTime: '2026-05-11',
    lastReplyMember: 'Alice',
    tags: ['头部达人', '高转化', '品牌挚友'],
  },
  {
    key: '2',
    id: 'INF002',
    name: '@james_style',
    avatar: '#4ECDC4',
    platforms: ['Instagram', 'YouTube'],
    category: '服饰时尚',
    followers: 1580000,
    engagementRate: 5.4,
    country: '英国',
    handler: 'Bob',
    cooperationStatus: '洽谈中',
    teamContactStatus: '建联中',
    contactStatus: '已建联',
    lastReachTime: '2026-05-08',
    lastReachMember: 'Bob',
    lastReplyTime: '2026-05-09',
    lastReplyMember: 'Bob',
    tags: ['头部达人', '时尚博主'],
  },
  {
    key: '3',
    id: 'INF003',
    name: '@tech_with_mike',
    avatar: '#45B7D1',
    platforms: ['YouTube', 'TikTok', 'Instagram'],
    category: '3C科技',
    followers: 4200000,
    engagementRate: 7.2,
    country: '美国',
    handler: 'Charlie',
    cooperationStatus: '已合作',
    teamContactStatus: '已建联',
    contactStatus: '已建联',
    lastReachTime: '2026-05-12',
    lastReachMember: 'Charlie',
    lastReplyTime: '2026-05-13',
    lastReplyMember: 'Charlie',
    tags: ['头部达人', '科技评测', 'KOL'],
  },
  {
    key: '4',
    id: 'INF004',
    name: '@sarah_home',
    avatar: '#96CEB4',
    platforms: ['Instagram', 'TikTok'],
    category: '家居生活',
    followers: 680000,
    engagementRate: 4.5,
    country: '加拿大',
    handler: 'Diana',
    cooperationStatus: '洽谈中',
    teamContactStatus: '建联中',
    contactStatus: '已建联',
    lastReachTime: '2026-04-20',
    lastReachMember: 'Diana',
    lastReplyTime: '2026-04-22',
    lastReplyMember: 'Diana',
    tags: ['腰部达人', '家居装饰'],
  },
  {
    key: '5',
    id: 'INF005',
    name: '@fit_lisa',
    avatar: '#DDA0DD',
    platforms: ['Instagram', 'TikTok', 'YouTube'],
    category: '运动健身',
    followers: 1950000,
    engagementRate: 8.1,
    country: '澳大利亚',
    handler: 'Eve',
    cooperationStatus: '已合作',
    teamContactStatus: '已建联',
    contactStatus: '已建联',
    lastReachTime: '2026-05-12',
    lastReachMember: 'Eve',
    lastReplyTime: '2026-05-13',
    lastReplyMember: 'Eve',
    tags: ['头部达人', '高互动', '健身博主'],
  },
  {
    key: '6',
    id: 'INF006',
    name: '@kitchen_master',
    avatar: '#F4A460',
    platforms: ['YouTube', 'Instagram'],
    category: '食品饮料',
    followers: 3200000,
    engagementRate: 5.9,
    country: '日本',
    handler: 'Alice',
    cooperationStatus: '初步接洽',
    teamContactStatus: '建联中',
    contactStatus: '未建联',
    lastReachTime: '2026-05-14',
    lastReachMember: 'Alice',
    lastReplyTime: '-',
    lastReplyMember: '-',
    tags: ['头部达人', '美食博主'],
  },
  {
    key: '7',
    id: 'INF007',
    name: '@travel_alex',
    avatar: '#20B2AA',
    platforms: ['Instagram', 'YouTube', 'TikTok'],
    category: '家居生活',
    followers: 4100000,
    engagementRate: 6.3,
    country: '德国',
    handler: 'Bob',
    cooperationStatus: '洽谈中',
    teamContactStatus: '已建联',
    contactStatus: '已建联',
    lastReachTime: '2026-05-06',
    lastReachMember: 'Bob',
    lastReplyTime: '2026-05-08',
    lastReplyMember: 'Bob',
    tags: ['头部达人', '旅行博主'],
  },
  {
    key: '8',
    id: 'INF008',
    name: '@skincare_sarah',
    avatar: '#FFB6C1',
    platforms: ['TikTok', 'Instagram'],
    category: '美妆护肤',
    followers: 890000,
    engagementRate: 9.2,
    country: '韩国',
    handler: 'Charlie',
    cooperationStatus: '已合作',
    teamContactStatus: '已建联',
    contactStatus: '已建联',
    lastReachTime: '2026-05-02',
    lastReachMember: 'Charlie',
    lastReplyTime: '2026-05-03',
    lastReplyMember: 'Charlie',
    tags: ['腰部达人', '高转化', '成分党'],
  },
  {
    key: '9',
    id: 'INF009',
    name: '@gaming_pro',
    avatar: '#778899',
    platforms: ['YouTube', 'TikTok'],
    category: '3C科技',
    followers: 5800000,
    engagementRate: 7.8,
    country: '巴西',
    handler: 'Diana',
    cooperationStatus: '洽谈中',
    teamContactStatus: '建联中',
    contactStatus: '已建联',
    lastReachTime: '2026-04-28',
    lastReachMember: 'Diana',
    lastReplyTime: '2026-05-01',
    lastReplyMember: 'Diana',
    tags: ['头部达人', '游戏博主'],
  },
  {
    key: '10',
    id: 'INF010',
    name: '@mom_tips',
    avatar: '#FF69B4',
    platforms: ['Facebook', 'Instagram'],
    category: '母婴用品',
    followers: 1250000,
    engagementRate: 5.1,
    country: '法国',
    handler: 'Eve',
    cooperationStatus: '已合作',
    teamContactStatus: '已建联',
    contactStatus: '已建联',
    lastReachTime: '2026-04-15',
    lastReachMember: 'Eve',
    lastReplyTime: '2026-04-16',
    lastReplyMember: 'Eve',
    tags: ['头部达人', '母婴博主'],
  },
  {
    key: '11',
    id: 'INF011',
    name: '@street_style',
    avatar: '#2F4F4F',
    platforms: ['Instagram'],
    category: '服饰时尚',
    followers: 520000,
    engagementRate: 4.2,
    country: '意大利',
    handler: 'Alice',
    cooperationStatus: '初步接洽',
    teamContactStatus: '未建联',
    contactStatus: '未建联',
    lastReachTime: '2026-05-13',
    lastReachMember: 'Alice',
    lastReplyTime: '-',
    lastReplyMember: '-',
    tags: ['腰部达人', '潮男'],
  },
  {
    key: '12',
    id: 'INF012',
    name: '@yoga_with_ness',
    avatar: '#9370DB',
    platforms: ['Instagram', 'YouTube'],
    category: '运动健身',
    followers: 780000,
    engagementRate: 6.5,
    country: '印度',
    handler: 'Bob',
    cooperationStatus: '洽谈中',
    teamContactStatus: '建联中',
    contactStatus: '已建联',
    lastReachTime: '2026-04-25',
    lastReachMember: 'Bob',
    lastReplyTime: '2026-04-27',
    lastReplyMember: 'Bob',
    tags: ['腰部达人', '瑜伽达人'],
  },
  {
    key: '13',
    id: 'INF013',
    name: '@tech_daily',
    avatar: '#4169E1',
    platforms: ['YouTube', 'TikTok', 'Instagram', 'Facebook'],
    category: '3C科技',
    followers: 8900000,
    engagementRate: 6.9,
    country: '美国',
    handler: 'Charlie',
    cooperationStatus: '已合作',
    teamContactStatus: '已建联',
    contactStatus: '已建联',
    lastReachTime: '2026-05-01',
    lastReachMember: 'Charlie',
    lastReplyTime: '2026-05-02',
    lastReplyMember: 'Charlie',
    tags: ['头部达人', '科技媒体'],
  },
  {
    key: '14',
    id: 'INF014',
    name: '@pet_lover',
    avatar: '#FF8C00',
    platforms: ['TikTok', 'Instagram'],
    category: '家居生活',
    followers: 2100000,
    engagementRate: 8.5,
    country: '西班牙',
    handler: 'Diana',
    cooperationStatus: '洽谈中',
    teamContactStatus: '已建联',
    contactStatus: '已建联',
    lastReachTime: '2026-04-18',
    lastReachMember: 'Diana',
    lastReplyTime: '2026-04-20',
    lastReplyMember: 'Diana',
    tags: ['头部达人', '宠物博主', '萌宠'],
  },
  {
    key: '15',
    id: 'INF015',
    name: '@coffee_culture',
    avatar: '#8B4513',
    platforms: ['Instagram', 'YouTube'],
    category: '食品饮料',
    followers: 450000,
    engagementRate: 5.7,
    country: '澳大利亚',
    handler: 'Eve',
    cooperationStatus: '未联系',
    teamContactStatus: '未建联',
    contactStatus: '未建联',
    lastReachTime: '-',
    lastReachMember: '-',
    lastReplyTime: '-',
    lastReplyMember: '-',
    tags: ['腰部达人', '咖啡文化'],
  },
  {
    key: '16',
    id: 'INF016',
    name: '@beauty_hacks',
    avatar: '#FF1493',
    platforms: ['TikTok', 'Instagram', 'YouTube'],
    category: '美妆护肤',
    followers: 3500000,
    engagementRate: 7.3,
    country: '英国',
    handler: 'Alice',
    cooperationStatus: '已合作',
    teamContactStatus: '已建联',
    contactStatus: '已建联',
    lastReachTime: '2026-04-10',
    lastReachMember: 'Alice',
    lastReplyTime: '2026-04-12',
    lastReplyMember: 'Alice',
    tags: ['头部达人', '美妆教程'],
  },
  {
    key: '17',
    id: 'INF017',
    name: '@minimal_life',
    avatar: '#A9A9A9',
    platforms: ['Instagram'],
    category: '家居生活',
    followers: 320000,
    engagementRate: 4.8,
    country: '瑞典',
    handler: 'Bob',
    cooperationStatus: '初步接洽',
    teamContactStatus: '建联中',
    contactStatus: '未建联',
    lastReachTime: '2026-05-11',
    lastReachMember: 'Bob',
    lastReplyTime: '-',
    lastReplyMember: '-',
    tags: ['腰部达人', '极简生活'],
  },
  {
    key: '18',
    id: 'INF018',
    name: '@sneaker_head',
    avatar: '#DC143C',
    platforms: ['Instagram', 'TikTok'],
    category: '服饰时尚',
    followers: 1680000,
    engagementRate: 5.6,
    country: '美国',
    handler: 'Charlie',
    cooperationStatus: '洽谈中',
    teamContactStatus: '已建联',
    contactStatus: '已建联',
    lastReachTime: '2026-04-22',
    lastReachMember: 'Charlie',
    lastReplyTime: '2026-04-24',
    lastReplyMember: 'Charlie',
    tags: ['头部达人', '球鞋博主'],
  },
  {
    key: '19',
    id: 'INF019',
    name: '@organic_living',
    avatar: '#228B22',
    platforms: ['Instagram', 'Facebook'],
    category: '食品饮料',
    followers: 560000,
    engagementRate: 4.9,
    country: '新西兰',
    handler: 'Diana',
    cooperationStatus: '未联系',
    teamContactStatus: '未建联',
    contactStatus: '未建联',
    lastReachTime: '-',
    lastReachMember: '-',
    lastReplyTime: '-',
    lastReplyMember: '-',
    tags: ['腰部达人', '有机生活'],
  },
  {
    key: '20',
    id: 'INF020',
    name: '@dance_queen',
    avatar: '#FF00FF',
    platforms: ['TikTok', 'Instagram', 'YouTube'],
    category: '运动健身',
    followers: 6800000,
    engagementRate: 9.8,
    country: '韩国',
    handler: 'Eve',
    cooperationStatus: '已合作',
    teamContactStatus: '已建联',
    contactStatus: '已建联',
    lastReachTime: '2026-03-28',
    lastReachMember: 'Eve',
    lastReplyTime: '2026-03-30',
    lastReplyMember: 'Eve',
    tags: ['头部达人', '舞蹈博主', '高互动'],
  },
]

const platformOptions = ['Instagram', 'Facebook', 'YouTube', 'TikTok']
const categoryOptions = ['美妆护肤', '服饰时尚', '3C科技', '家居生活', '母婴用品', '运动健身', '食品饮料']
const statusOptions = ['未联系', '初步接洽', '洽谈中', '已合作', '已拒绝']
const contactStatusOptions = ['未建联', '已建联']
const teamContactStatusOptions = ['未建联', '建联中', '已建联']
const handlerOptions = ['Alice', 'Bob', 'Charlie', 'Diana', 'Eve']

export default function Influencers() {
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([])
  const [drawerVisible, setDrawerVisible] = useState(false)
  const [selectedInfluencer, setSelectedInfluencer] = useState<Influencer | null>(null)

  // 筛选状态
  const [platformFilter, setPlatformFilter] = useState<string[]>([])
  const [categoryFilter, setCategoryFilter] = useState<string>()
  const [statusFilter, setStatusFilter] = useState<string>()
  const [contactStatusFilter, setContactStatusFilter] = useState<string>()
  const [teamContactStatusFilter, setTeamContactStatusFilter] = useState<string>()
  const [handlerFilter, setHandlerFilter] = useState<string>()
  const [tagFilter, setTagFilter] = useState<string>()
  const [searchText, setSearchText] = useState('')

  const columns: ColumnsType<Influencer> = [
    {
      title: '达人信息',
      key: 'info',
      fixed: 'left',
      width: 250,
      render: (_, record) => (
        <div className="flex items-center gap-3">
          <Avatar
            size={40}
            style={{ backgroundColor: record.avatar, fontSize: '16px', fontWeight: 600 }}
          >
            {record.name[1]?.toUpperCase() || record.name[0].toUpperCase()}
          </Avatar>
          <div>
            <div className="font-medium">
              <Link to={`/influencers/${record.id}`} className="hover:text-primary-600">
                {record.name}
              </Link>
            </div>
            <div className="text-gray-400 text-sm">{record.id}</div>
          </div>
        </div>
      ),
    },
    {
      title: '社媒平台',
      dataIndex: 'platforms',
      key: 'platforms',
      width: 140,
      render: (platforms: string[]) => (
        <Space size={4}>
          {platforms.slice(0, 2).map((p) => {
            const colorMap: Record<string, string> = {
              'Instagram': 'magenta',
              'Facebook': 'blue',
              'YouTube': 'red',
              'TikTok': 'cyan',
            }
            const abbrMap: Record<string, string> = {
              'Instagram': 'INS',
              'Facebook': 'FB',
              'YouTube': 'YT',
              'TikTok': 'TT',
            }
            return (
              <Tag color={colorMap[p]} key={p} className="text-xs px-1">
                {abbrMap[p] || p}
              </Tag>
            )
          })}
          {platforms.length > 2 && (
            <Tooltip title={platforms.slice(2).join(', ')}>
              <Tag className="text-xs px-1">+{platforms.length - 2}</Tag>
            </Tooltip>
          )}
        </Space>
      ),
    },
    {
      title: '品类',
      dataIndex: 'category',
      key: 'category',
      width: 100,
      filters: categoryOptions.map((c) => ({ text: c, value: c })),
      onFilter: (value, record) => record.category === value,
    },
    {
      title: '粉丝量',
      dataIndex: 'followers',
      key: 'followers',
      width: 100,
      sorter: (a, b) => a.followers - b.followers,
      render: (val: number) => `${(val / 10000).toFixed(1)}万`,
    },
    {
      title: '互动率',
      dataIndex: 'engagementRate',
      key: 'engagementRate',
      width: 90,
      sorter: (a, b) => a.engagementRate - b.engagementRate,
      render: (val: number) => (
        <span className={val > 5 ? 'text-green-500' : val > 3 ? 'text-yellow-500' : 'text-red-500'}>
          {val}%
        </span>
      ),
    },
    {
      title: '合作状态',
      dataIndex: 'cooperationStatus',
      key: 'cooperationStatus',
      width: 100,
      render: (status: string) => {
        const colorMap: Record<string, string> = {
          '未联系': 'default',
          '初步接洽': 'processing',
          '洽谈中': 'warning',
          '已合作': 'success',
          '已拒绝': 'error',
        }
        return <Badge status={colorMap[status] as any} text={status} />
      },
    },
    {
      title: '对接人',
      dataIndex: 'handler',
      key: 'handler',
      width: 80,
    },
    {
      title: '团队联系状态',
      dataIndex: 'teamContactStatus',
      key: 'teamContactStatus',
      width: 110,
      render: (status: string) => {
        const colorMap: Record<string, string> = {
          '未建联': 'default',
          '建联中': 'processing',
          '已建联': 'success',
        }
        return <Badge status={colorMap[status] as any} text={status} />
      },
    },
    {
      title: '标签',
      dataIndex: 'tags',
      key: 'tags',
      width: 150,
      render: (tags: string[]) => (
        <Space wrap>
          {tags.slice(0, 2).map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
          {tags.length > 2 && <Tag>+{tags.length - 2}</Tag>}
        </Space>
      ),
    },
    {
      title: '最近触达',
      key: 'lastReach',
      width: 140,
      render: (_, record) => (
        <div className="text-sm">
          <div>{record.lastReachTime}</div>
          <div className="text-gray-400">{record.lastReachMember}</div>
        </div>
      ),
    },
    {
      title: '最近回复',
      key: 'lastReply',
      width: 140,
      render: (_, record) => (
        <div className="text-sm">
          <div>{record.lastReplyTime}</div>
          <div className="text-gray-400">{record.lastReplyMember}</div>
        </div>
      ),
    },
    {
      title: '操作',
      key: 'action',
      fixed: 'right',
      width: 120,
      render: (_, record) => (
        <Space>
          <Tooltip title="发邮件">
            <Button type="text" size="small" icon={<MailOutlined />} />
          </Tooltip>
          <Tooltip title="发消息">
            <Button type="text" size="small" icon={<MessageOutlined />} onClick={() => {
              setSelectedInfluencer(record)
              setDrawerVisible(true)
            }} />
          </Tooltip>
        </Space>
      ),
    },
  ]

  const rowSelection = {
    selectedRowKeys,
    onChange: (keys: React.Key[]) => setSelectedRowKeys(keys),
  }

  const filteredData = mockData.filter((item) => {
    if (searchText && !item.name.toLowerCase().includes(searchText.toLowerCase())) return false
    if (platformFilter.length && !platformFilter.some((p) => item.platforms.includes(p))) return false
    if (categoryFilter && item.category !== categoryFilter) return false
    if (statusFilter && item.cooperationStatus !== statusFilter) return false
    if (contactStatusFilter && item.contactStatus !== contactStatusFilter) return false
    if (teamContactStatusFilter && item.teamContactStatus !== teamContactStatusFilter) return false
    if (handlerFilter && item.handler !== handlerFilter) return false
    return true
  })

  return (
    <div className="space-y-4">
      {/* 顶部操作栏 */}
      <Card bordered={false} className="shadow-sm">
        <div className="flex flex-wrap gap-4 items-center">
          <Input
            placeholder="搜索达人名称/ID"
            prefix={<SearchOutlined />}
            style={{ width: 240 }}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          
          <Select
            placeholder="社媒平台"
            mode="multiple"
            style={{ width: 180 }}
            allowClear
            value={platformFilter}
            onChange={setPlatformFilter}
          >
            {platformOptions.map((p) => (
              <Option key={p} value={p}>{p}</Option>
            ))}
          </Select>

          <Select
            placeholder="品类"
            style={{ width: 120 }}
            allowClear
            value={categoryFilter}
            onChange={setCategoryFilter}
          >
            {categoryOptions.map((c) => (
              <Option key={c} value={c}>{c}</Option>
            ))}
          </Select>

          <Select
            placeholder="合作状态"
            style={{ width: 120 }}
            allowClear
            value={statusFilter}
            onChange={setStatusFilter}
          >
            {statusOptions.map((s) => (
              <Option key={s} value={s}>{s}</Option>
            ))}
          </Select>

          <Select
            placeholder="团队联系状态"
            style={{ width: 130 }}
            allowClear
            value={teamContactStatusFilter}
            onChange={setTeamContactStatusFilter}
          >
            {teamContactStatusOptions.map((s) => (
              <Option key={s} value={s}>{s}</Option>
            ))}
          </Select>

          <Select
            placeholder="对接人"
            style={{ width: 100 }}
            allowClear
            value={handlerFilter}
            onChange={setHandlerFilter}
          >
            {handlerOptions.map((h) => (
              <Option key={h} value={h}>{h}</Option>
            ))}
          </Select>

          <div className="flex-1" />

          <Space>
            <Button icon={<ExportOutlined />}>导出</Button>
            <Button type="primary" icon={<PlusOutlined />}>新建达人</Button>
          </Space>
        </div>

        {/* 高级筛选 */}
        <div className="mt-4 pt-4 border-t border-gray-100 flex flex-wrap gap-4">
          <span className="text-gray-500">筛选条件：</span>
          <span className="text-gray-600">已选择 <strong>{filteredData.length}</strong> 位达人</span>
          {(platformFilter.length || categoryFilter || statusFilter || teamContactStatusFilter || handlerFilter) && (
            <Button type="link" size="small" onClick={() => {
              setPlatformFilter([])
              setCategoryFilter(undefined)
              setStatusFilter(undefined)
              setContactStatusFilter(undefined)
              setTeamContactStatusFilter(undefined)
              setHandlerFilter(undefined)
              setTagFilter(undefined)
            }}>
              清除筛选
            </Button>
          )}
        </div>
      </Card>

      {/* 数据表格 */}
      <Card bordered={false} className="shadow-sm">
        <Table
          rowSelection={rowSelection}
          columns={columns}
          dataSource={filteredData}
          pagination={{
            total: filteredData.length,
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total) => `共 ${total} 条`,
          }}
          scroll={{ x: 1600 }}
          size="middle"
        />
      </Card>

      {/* 快捷操作抽屉 */}
      <Drawer
        title="快捷操作"
        placement="right"
        onClose={() => setDrawerVisible(false)}
        open={drawerVisible}
        width={400}
      >
        {selectedInfluencer && (
          <div className="space-y-6">
            {/* 达人信息 */}
            <div className="flex items-center gap-4 pb-4 border-b">
              <Avatar
                size={64}
                style={{ backgroundColor: selectedInfluencer.avatar, fontSize: '24px', fontWeight: 600 }}
              >
                {selectedInfluencer.name[1]?.toUpperCase() || selectedInfluencer.name[0].toUpperCase()}
              </Avatar>
              <div>
                <div className="text-lg font-medium">{selectedInfluencer.name}</div>
                <div className="text-gray-500">{selectedInfluencer.id}</div>
              </div>
            </div>

            {/* 快速统计 */}
            <Row gutter={16}>
              <Col span={12}>
                <Statistic title="粉丝量" value={selectedInfluencer.followers} />
              </Col>
              <Col span={12}>
                <Statistic title="互动率" value={selectedInfluencer.engagementRate} suffix="%" />
              </Col>
            </Row>

            {/* 联系方式 */}
            <div>
              <h4 className="mb-3">联系方式</h4>
              <Space direction="vertical" className="w-full">
                <Button icon={<MailOutlined />} block>发送邮件</Button>
                <Button icon={<MessageOutlined />} block>发送消息</Button>
                <Button icon={<PhoneOutlined />} block>拨打电话</Button>
              </Space>
            </div>

            {/* CRM状态 */}
            <div>
              <h4 className="mb-3">CRM状态</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">对接人：</span>
                  <span>{selectedInfluencer.handler}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">合作状态：</span>
                  <span>{selectedInfluencer.cooperationStatus}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">团队联系状态：</span>
                  <span>{selectedInfluencer.teamContactStatus}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">本人联系状态：</span>
                  <span>{selectedInfluencer.contactStatus}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">最近触达：</span>
                  <span>{selectedInfluencer.lastReachTime} - {selectedInfluencer.lastReachMember}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">最近回复：</span>
                  <span>{selectedInfluencer.lastReplyTime} - {selectedInfluencer.lastReplyMember}</span>
                </div>
              </div>
            </div>

            {/* 查看详情 */}
            <Button type="primary" block>
              <Link to={`/influencers/${selectedInfluencer.id}`} onClick={() => setDrawerVisible(false)}>
                查看完整详情
              </Link>
            </Button>
          </div>
        )}
      </Drawer>
    </div>
  )
}

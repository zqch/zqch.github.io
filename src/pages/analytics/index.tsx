import { Card, Row, Col, Statistic, Table, Progress, Tag, Button } from 'antd'
import { RiseOutlined, EyeOutlined, HeartOutlined, ShareAltOutlined, DownloadOutlined } from '@ant-design/icons'
import type { ColumnsType } from 'antd/es/table'

interface DataOverview {
  totalImpressions: number
  totalEngagement: number
  avgEngagementRate: number
  totalContent: number
}

interface ContentPerformance {
  key: string
  influencer: string
  platform: string
  content: string
  impressions: number
  likes: number
  comments: number
  shares: number
  saves: number
  engagementRate: number
}

interface InfluencerRank {
  key: string
  rank: number
  name: string
  avatar: string
  category: string
  totalContent: number
  avgEngagement: number
  roi: string
}

const mockOverview: DataOverview = {
  totalImpressions: 1256800,
  totalEngagement: 89520,
  avgEngagementRate: 7.12,
  totalContent: 156,
}

const mockContentPerformance: ContentPerformance[] = [
  {
    key: '1',
    influencer: '@beauty_guru',
    platform: 'Instagram',
    content: '精华液测评视频',
    impressions: 125000,
    likes: 8500,
    comments: 620,
    shares: 1200,
    saves: 3500,
    engagementRate: 10.7,
  },
  {
    key: '2',
    influencer: '@tech_reviewer',
    platform: 'Facebook',
    content: '无线耳机测评',
    impressions: 89000,
    likes: 4200,
    comments: 380,
    shares: 890,
    saves: 1200,
    engagementRate: 7.1,
  },
  {
    key: '3',
    influencer: '@fashion_blogger',
    platform: 'Instagram',
    content: '新品穿搭分享',
    impressions: 67000,
    likes: 3800,
    comments: 290,
    shares: 560,
    saves: 890,
    engagementRate: 8.5,
  },
]

const mockInfluencerRank: InfluencerRank[] = [
  { key: '1', rank: 1, name: '@beauty_guru', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix', category: '美妆护肤', totalContent: 12, avgEngagement: 10.7, roi: '3.2x' },
  { key: '2', rank: 2, name: '@fitness_influencer', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Shadow', category: '运动健身', totalContent: 8, avgEngagement: 9.2, roi: '2.8x' },
  { key: '3', rank: 3, name: '@tech_reviewer', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Molly', category: '3C科技', totalContent: 15, avgEngagement: 7.1, roi: '2.5x' },
  { key: '4', rank: 4, name: '@lifestyle_creator', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Scarlett', category: '家居生活', totalContent: 6, avgEngagement: 6.8, roi: '2.1x' },
  { key: '5', rank: 5, name: '@fashion_blogger', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka', category: '服饰时尚', totalContent: 10, avgEngagement: 8.5, roi: '1.9x' },
]

export default function Analytics() {
  const contentColumns: ColumnsType<ContentPerformance> = [
    { title: '达人', dataIndex: 'influencer', key: 'influencer', width: 150 },
    { title: '平台', dataIndex: 'platform', key: 'platform', width: 100 },
    { title: '内容', dataIndex: 'content', key: 'content' },
    { title: '曝光', dataIndex: 'impressions', key: 'impressions', width: 100, render: (v) => `${(v / 10000).toFixed(1)}万` },
    { title: '点赞', dataIndex: 'likes', key: 'likes', width: 80 },
    { title: '评论', dataIndex: 'comments', key: 'comments', width: 80 },
    { title: '分享', dataIndex: 'shares', key: 'shares', width: 80 },
    { title: '收藏', dataIndex: 'saves', key: 'saves', width: 80 },
    {
      title: '互动率',
      dataIndex: 'engagementRate',
      key: 'engagementRate',
      width: 100,
      render: (v: number) => <span className="text-green-500 font-medium">{v}%</span>,
    },
  ]

  return (
    <div className="space-y-4">
      {/* 数据概览 */}
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm">
            <Statistic
              title="总曝光量"
              value={mockOverview.totalImpressions}
              formatter={(v) => `${(Number(v) / 10000).toFixed(1)}万`}
              prefix={<EyeOutlined className="text-blue-500" />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm">
            <Statistic
              title="总互动量"
              value={mockOverview.totalEngagement}
              formatter={(v) => `${(Number(v) / 10000).toFixed(1)}万`}
              prefix={<HeartOutlined className="text-pink-500" />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm">
            <Statistic
              title="平均互动率"
              value={mockOverview.avgEngagementRate}
              precision={2}
              suffix="%"
              prefix={<RiseOutlined className="text-green-500" />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm">
            <Statistic
              title="内容发布数"
              value={mockOverview.totalContent}
              prefix={<ShareAltOutlined className="text-purple-500" />}
            />
          </Card>
        </Col>
      </Row>

      {/* 趋势图表 */}
      <Card title="近30天数据趋势" className="shadow-sm">
        <div className="h-64 flex items-center justify-center text-gray-400">
          趋势图表区域 (ECharts / Recharts)
        </div>
      </Card>

      <Row gutter={[16, 16]}>
        {/* 内容效果详情 */}
        <Col xs={24} lg={14}>
          <Card title="内容效果详情" className="shadow-sm">
            <Table
              columns={contentColumns}
              dataSource={mockContentPerformance}
              pagination={false}
              size="small"
            />
          </Card>
        </Col>

        {/* 达人效果排行 */}
        <Col xs={24} lg={10}>
          <Card title="达人效果TOP5" className="shadow-sm">
            <div className="space-y-4">
              {mockInfluencerRank.map((item) => (
                <div key={item.key} className="flex items-center gap-3 p-3 bg-gray-50 rounded">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold ${
                    item.rank === 1 ? 'bg-yellow-400 text-white' :
                    item.rank === 2 ? 'bg-gray-300 text-white' :
                    item.rank === 3 ? 'bg-orange-400 text-white' :
                    'bg-gray-200 text-gray-600'
                  }`}>
                    {item.rank}
                  </div>
                  <img src={item.avatar} alt={item.name} className="w-8 h-8 rounded-full" />
                  <div className="flex-1">
                    <div className="font-medium">{item.name}</div>
                    <div className="text-sm text-gray-500">{item.category}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-green-500">{item.avgEngagement}%</div>
                    <div className="text-sm text-gray-500">ROI: {item.roi}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </Col>
      </Row>

      {/* 品类效果对比 */}
      <Card title="品类效果对比" className="shadow-sm">
        <div className="space-y-4">
          {['美妆护肤', '服饰时尚', '3C科技', '家居生活', '运动健身'].map((cat, i) => (
            <div key={cat} className="flex items-center gap-4">
              <span className="w-20 text-gray-600">{cat}</span>
              <Progress
                percent={80 - i * 12}
                strokeColor={['#0ea5e9', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'][i]}
                format={(p) => `${p}%`}
              />
              <span className="text-gray-500 text-sm w-16">{80 - i * 12}%</span>
            </div>
          ))}
        </div>
      </Card>

      {/* 数据导出 */}
      <Card className="shadow-sm">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="font-medium">数据导出</h3>
            <p className="text-gray-500 text-sm">导出Excel/CSV格式的数据报告</p>
          </div>
          <div className="flex gap-2">
            <Tag color="green">Excel</Tag>
            <Tag color="blue">CSV</Tag>
            <Button type="primary" icon={<DownloadOutlined />}>
              导出数据
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}

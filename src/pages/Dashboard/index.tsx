import { useState, useMemo } from 'react'
import { Card, Row, Col, Table, Tag, Progress, Timeline, Statistic, Select, Tooltip } from 'antd'
import {
  TeamOutlined,
  SendOutlined,
  FileTextOutlined,
  RiseOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
} from '@ant-design/icons'
import type { ColumnsType } from 'antd/es/table'

interface RecentActivity {
  key: string
  type: 'outreach' | 'content' | 'influencer'
  title: string
  time: string
  status: 'success' | 'pending' | 'error'
}

interface TodoItem {
  key: string
  title: string
  deadline: string
  priority: 'high' | 'medium' | 'low'
}

export default function Dashboard() {
  const kpiData = [
    { title: '达人总数', value: 1258, icon: <TeamOutlined />, color: '#0ea5e9', suffix: '人' },
    { title: '触达中项目', value: 24, icon: <SendOutlined />, color: '#8b5cf6', suffix: '个' },
    { title: '内容发布数', value: 156, icon: <FileTextOutlined />, color: '#10b981', suffix: '篇' },
    { title: '平均互动率', value: 4.8, icon: <RiseOutlined />, color: '#f59e0b', suffix: '%', precision: 1 },
  ]

  const recentActivities: RecentActivity[] = [
    { key: '1', type: 'outreach', title: '向 @beauty_guru 发送合作邀请', time: '10分钟前', status: 'success' },
    { key: '2', type: 'content', title: '收到 @fashion_blogger 的内容提交', time: '30分钟前', status: 'pending' },
    { key: '3', type: 'influencer', title: '新增达人 @tech_reviewer', time: '1小时前', status: 'success' },
    { key: '4', type: 'outreach', title: '@lifestyle_creator 已接受合作', time: '2小时前', status: 'success' },
    { key: '5', type: 'content', title: '@fitness_influencer 内容审核未通过', time: '3小时前', status: 'error' },
  ]

  const todoList: TodoItem[] = [
    { key: '1', title: '审核 @fashion_blogger 的内容', deadline: '今天 18:00', priority: 'high' },
    { key: '2', title: '发送美妆品类达人邀约', deadline: '今天 17:00', priority: 'high' },
    { key: '3', title: '更新 3C 品类达人资料', deadline: '明天 12:00', priority: 'medium' },
    { key: '4', title: '导出本周数据报表', deadline: '周五 18:00', priority: 'low' },
  ]

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'outreach': return <SendOutlined className="text-primary-500" />
      case 'content': return <FileTextOutlined className="text-purple-500" />
      case 'influencer': return <TeamOutlined className="text-green-500" />
      default: return null
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success': return <CheckCircleOutlined className="text-green-500" />
      case 'pending': return <ClockCircleOutlined className="text-yellow-500" />
      case 'error': return <ExclamationCircleOutlined className="text-red-500" />
      default: return null
    }
  }

  const todoColumns: ColumnsType<TodoItem> = [
    { title: '待办事项', dataIndex: 'title', key: 'title' },
    {
      title: '截止时间',
      dataIndex: 'deadline',
      key: 'deadline',
      render: (text) => <span className="text-gray-500">{text}</span>,
    },
    {
      title: '优先级',
      dataIndex: 'priority',
      key: 'priority',
      render: (priority) => {
        const colors = { high: 'red', medium: 'orange', low: 'green' }
        const labels = { high: '高', medium: '中', low: '低' }
        return <Tag color={colors[priority]}>{labels[priority]}</Tag>
      },
    },
  ]

  // 趋势数据生成
  const [timeRange, setTimeRange] = useState('30d')
  const [hoverIdx, setHoverIdx] = useState<number | null>(null)

  const generateTrendData = (days: number) => {
    const data = []
    const now = new Date()
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(now)
      date.setDate(date.getDate() - i)
      const mm = String(date.getMonth() + 1).padStart(2, '0')
      const dd = String(date.getDate()).padStart(2, '0')
      data.push({
        fullDate: `${date.getFullYear()}-${mm}-${dd}`,
        label: `${mm}-${dd}`,
        influencerCount: Math.floor(1200 + Math.sin(i * 0.3) * 60 + Math.random() * 40),
        outreachProjects: Math.floor(20 + Math.sin(i * 0.5) * 8 + Math.random() * 6),
        contentPosts: Math.floor(130 + Math.cos(i * 0.2) * 30 + Math.random() * 25),
      })
    }
    return data
  }

  const trendData7 = useMemo(() => generateTrendData(7), [])
  const trendData30 = useMemo(() => generateTrendData(30), [])

  const currentData = timeRange === '7d' ? trendData7 : trendData30
  const chartWidth = 900
  const chartHeight = 280
  const padLeft = 50
  const padRight = 40
  const padTop = 20
  const padBottom = 50
  const innerW = chartWidth - padLeft - padRight
  const innerH = chartHeight - padTop - padBottom

  // 归一化到像素坐标
  const toX = (idx: number) => padLeft + (idx / (currentData.length - 1)) * innerW

  // 达人总数：Y轴左侧（范围1100~1350）
  const infMin = 1100, infMax = 1380
  const toY1 = (val: number) => padTop + innerH - ((val - infMin) / (infMax - infMin)) * innerH

  // 触达项目：Y轴右侧（范围10~35）
  const outMin = 8, outMax = 38
  const toY2 = (val: number) => padTop + innerH - ((val - outMin) / (outMax - outMin)) * innerH

  // 内容发布：Y轴右侧（范围90~200）
  const conMin = 80, conMax = 210
  const toY3 = (val: number) => padTop + innerH - ((val - conMin) / (conMax - conMin)) * innerH

  // 贝塞尔曲线路径生成
  const createSmoothPath = (data: typeof currentData, key: string, toY: (v: number) => number) => {
    if (data.length < 2) return ''
    let d = `M ${toX(0)} ${toY((data[0] as any)[key])}`
    for (let i = 0; i < data.length - 1; i++) {
      const x0 = toX(i), y0 = toY((data[i] as any)[key])
      const x1 = toX(i + 1), y1 = toY((data[i + 1] as any)[key])
      const cx = (x0 + x1) / 2
      d += ` C ${(x0 + cx) / 2} ${y0}, ${(cx + x1) / 2} ${y1}, ${x1} ${y1}`
    }
    return d
  }

  // Y轴刻度标签
  const yTicks1 = [1100, 1200, 1300, 1380]
  const yTicks2 = [10, 20, 30]
  const yTicks3 = [100, 150, 200]

  // X轴采样点
  const xTickStep = timeRange === '30d' ? Math.ceil(currentData.length / 9) : 1
  const xTicks = currentData.filter((_, i) => i % xTickStep === 0 || i === currentData.length - 1)

  // 最新汇总值
  const lastItem = currentData[currentData.length - 1]

  return (
    <div className="space-y-6">
      {/* KPI 卡片 */}
      <Row gutter={[16, 16]}>
        {kpiData.map((item, index) => (
          <Col xs={24} sm={12} lg={6} key={index}>
            <Card bordered={false} className="shadow-sm">
              <Statistic
                title={<span className="text-gray-500">{item.title}</span>}
                value={item.value}
                precision={item.precision || 0}
                suffix={item.suffix}
                prefix={<span style={{ color: item.color }}>{item.icon}</span>}
                valueStyle={{ color: '#1f2937', fontWeight: 600 }}
              />
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={[16, 16]}>
        {/* 近期动态 */}
        <Col xs={24} lg={14}>
          <Card
            title="近期动态"
            bordered={false}
            className="shadow-sm"
            extra={<a href="/influencers">查看全部</a>}
          >
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.key} className="flex items-start gap-3 pb-3 border-b border-gray-100 last:border-0">
                  <div className="mt-1">{getActivityIcon(activity.type)}</div>
                  <div className="flex-1">
                    <div className="text-gray-800">{activity.title}</div>
                    <div className="text-gray-400 text-sm mt-1">{activity.time}</div>
                  </div>
                  {getStatusIcon(activity.status)}
                </div>
              ))}
            </div>
          </Card>
        </Col>

        {/* 待办事项 */}
        <Col xs={24} lg={10}>
          <Card
            title="待办事项"
            bordered={false}
            className="shadow-sm"
            extra={<a href="/collaboration">查看全部</a>}
          >
            <Table
              dataSource={todoList}
              columns={todoColumns}
              pagination={false}
              size="small"
            />
          </Card>
        </Col>
      </Row>

      {/* 数据趋势 - 曲线图 */}
      <Row gutter={[16, 16]}>
        <Col span={24}>
          <Card
            title="数据趋势"
            bordered={false}
            className="shadow-sm"
            extra={
              <Select value={timeRange} onChange={setTimeRange} className="w-32">
                <Select.Option value="7d">近 7 天</Select.Option>
                <Select.Option value="30d">近 30 天</Select.Option>
              </Select>
            }
          >
            {/* 顶部统计卡片 */}
            <div className="flex gap-8 mb-2">
              <div>
                <div className="text-gray-400 text-xs flex items-center gap-1">
                  达人总数
                  <span className="text-gray-300 cursor-help" title="当前达人库总数">ⓘ</span>
                </div>
                <div className="text-3xl font-semibold text-blue-500">{lastItem.influencerCount}</div>
              </div>
              <div>
                <div className="text-gray-400 text-xs flex items-center gap-1">
                  触达中项目
                  <span className="text-gray-300 cursor-help" title="正在触达的项目数">ⓘ</span>
                </div>
                <div className="text-3xl font-semibold text-purple-500">{lastItem.outreachProjects}</div>
              </div>
              <div>
                <div className="text-gray-400 text-xs flex items-center gap-1">
                  内容发布数
                  <span className="text-gray-300 cursor-help" title="已发布内容总数">ⓘ</span>
                </div>
                <div className="text-3xl font-semibold text-green-500">{lastItem.contentPosts}</div>
              </div>
            </div>

            {/* 图表区域 */}
            <div className="relative" style={{ width: '100%', height: chartHeight }} onMouseLeave={() => setHoverIdx(null)}>
              <svg width="100%" height={chartHeight} viewBox={`0 0 ${chartWidth} ${chartHeight}`} preserveAspectRatio="xMidYMid meet">

                {/* Y轴刻度线 & 标签 - 左侧（达人） */}
                {yTicks1.map((v) => (
                  <g key={`y1-${v}`}>
                    <line x1={padLeft} y1={toY1(v)} x2={chartWidth - padRight} y2={toY1(v)} stroke="#f0f0f0" strokeWidth="1" />
                    <text x={padLeft - 6} y={toY1(v)} textAnchor="end" dominantBaseline="middle" fontSize="11" fill="#999">{v}</text>
                  </g>
                ))}

                {/* Y轴标签 - 左 */}
                <text x={10} y={padTop + innerH / 2} fontSize="11" fill="#0ea5e9" transform={`rotate(-90, ${10}, ${padTop + innerH / 2})`} textAnchor="middle">达人总数</text>

                {/* 达人总数曲线 */}
                <path d={createSmoothPath(currentData, 'influencerCount', toY1)} fill="none" stroke="#0ea5e9" strokeWidth="2.5" strokeLinecap="round" />
                {/* 数据点 */}
                {currentData.map((item, i) => {
                  const cx = toX(i), cy = toY1(item.influencerCount)
                  const isHover = hoverIdx === i
                  return (
                    <circle key={`p1-${i}`} cx={cx} cy={cy} r={isHover ? 5 : 3}
                      fill="#fff" stroke="#0ea5e9" strokeWidth={isHover ? 2.5 : 1.5}
                      onMouseEnter={() => setHoverIdx(i)}
                    />
                  )
                })}

                {/* 触达项目曲线 */}
                <path d={createSmoothPath(currentData, 'outreachProjects', toY2)} fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="6 4" />
                {currentData.map((item, i) => (
                  <circle key={`p2-${i}`} cx={toX(i)} cy={toY2(item.outreachProjects)} r={hoverIdx === i ? 5 : 2.5}
                    fill="#fff" stroke="#f59e0b" strokeWidth={hoverIdx === i ? 2.5 : 1.5}
                    onMouseEnter={() => setHoverIdx(i)}
                  />
                ))}

                {/* 内容发布曲线 */}
                <path d={createSmoothPath(currentData, 'contentPosts', toY3)} fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" />
                {currentData.map((item, i) => (
                  <circle key={`p3-${i}`} cx={toX(i)} cy={toY3(item.contentPosts)} r={hoverIdx === i ? 5 : 2.5}
                    fill="#fff" stroke="#10b981" strokeWidth={hoverIdx === i ? 2.5 : 1.5}
                    onMouseEnter={() => setHoverIdx(i)}
                  />
                ))}

                {/* X轴日期标签 */}
                {xTicks.map((item, idx) => (
                  <text key={`xt-${idx}`} x={toX(currentData.indexOf(item))} y={chartHeight - padBottom + 20}
                    textAnchor="middle" fontSize="11" fill="#aaa">{item.label}
                  </text>
                ))}
                {/* X轴线 */}
                <line x1={padLeft} y1={chartHeight - padBottom} x2={chartWidth - padRight} y2={chartHeight - padBottom} stroke="#ddd" strokeWidth="1" />

                {/* 悬浮 Tooltip 背景框 */}
                {hoverIdx !== null && (() => {
                  const item = currentData[hoverIdx]
                  const tx = toX(hoverIdx)
                  return (
                    <g>
                      <rect x={tx - 70} y={15} width="140" height="95" rx="6" fill="#fff" stroke="#eee" strokeWidth="1" filter="drop-shadow(0 2px 6px rgba(0,0,0,0.12))" />
                      <text x={tx} y={34} textAnchor="middle" fontSize="11" fontWeight="600" fill="#333">{item.fullDate}</text>
                      <circle cx={tx - 50} cy={52} r="4" fill="#0ea5e9" />
                      <text x={tx - 42} y={56} fontSize="11" fill="#555">达人总数：{item.influencerCount}</text>
                      <circle cx={tx - 50} cy={72} r="4" fill="#f59e0b" />
                      <text x={tx - 42} y={76} fontSize="11" fill="#555">触达项目：{item.outreachProjects}</text>
                      <circle cx={tx - 50} cy={92} r="4" fill="#10b981" />
                      <text x={tx - 42} y={96} fontSize="11" fill="#555">内容发布：{item.contentPosts}</text>
                    </g>
                  )
                })()}
                {/* Tooltip 垂直参考线 */}
                {hoverIdx !== null && (
                  <line x1={toX(hoverIdx)} y1={padTop} x2={toX(hoverIdx)} y2={chartHeight - padBottom}
                    stroke="#ccc" strokeWidth="1" strokeDasharray="4 4" />
                )}
              </svg>

              {/* 底部图例 */}
              <div className="absolute bottom-[6px] left-1/2 transform -translate-x-1/2 flex gap-6 text-xs">
                <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-sky-500 rounded inline-block"></span>达人总数</span>
                <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-amber-500 rounded inline-block" style={{ borderTopStyle: 'dashed' }}></span>触达中项目</span>
                <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-green-500 rounded inline-block"></span>内容发布数</span>
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      {/* 品类分布 */}
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="达人品类分布" bordered={false} className="shadow-sm">
            <div className="space-y-4">
              {['美妆护肤', '服饰时尚', '3C科技', '家居生活', '母婴用品'].map((cat, i) => (
                <div key={cat} className="flex items-center gap-4">
                  <span className="w-20 text-gray-600">{cat}</span>
                  <Progress
                    percent={60 - i * 10}
                    strokeColor={['#0ea5e9', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'][i]}
                    showInfo={false}
                  />
                  <span className="text-gray-500 text-sm w-12">{60 - i * 10}%</span>
                </div>
              ))}
            </div>
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="触达进度" bordered={false} className="shadow-sm">
            <div className="space-y-4">
              {[
                { name: '美妆品类活动', total: 120, sent: 80, replied: 25 },
                { name: '3C品类活动', total: 85, sent: 60, replied: 18 },
                { name: '服饰品类活动', total: 100, sent: 45, replied: 12 },
              ].map((item) => (
                <div key={item.name} className="mb-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700">{item.name}</span>
                    <span className="text-gray-500 text-sm">
                      {item.sent}/{item.total} 已发送 | {item.replied} 已回复
                    </span>
                  </div>
                  <Progress
                    percent={Math.round((item.sent / item.total) * 100)}
                    success={{ percent: Math.round((item.replied / item.total) * 100) }}
                    strokeColor="#0ea5e9"
                  />
                </div>
              ))}
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  )
}

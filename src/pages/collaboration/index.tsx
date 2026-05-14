import { useState } from 'react'
import { Card, Tabs, List, Avatar, Tag, Button, Space, Input, Badge, Checkbox, Divider, message } from 'antd'
import {
  SendOutlined,
  MailOutlined,
  BellOutlined,
  TeamOutlined,
  UserOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  ExclamationCircleOutlined,
} from '@ant-design/icons'

interface Message {
  id: string
  type: 'email' | 'system' | 'task'
  title: string
  content: string
  sender: string
  senderAvatar?: string
  time: string
  read: boolean
  relatedInfluencer?: string
}

interface Task {
  id: string
  title: string
  assignee: string
  assigneeAvatar: string
  deadline: string
  priority: 'high' | 'medium' | 'low'
  status: 'pending' | 'in_progress' | 'completed'
}

const mockMessages: Message[] = [
  {
    id: '1',
    type: 'email',
    title: '收到 @beauty_guru 的合作回复',
    content: '您好，感谢您的邀请！我很乐意参与这次合作...',
    sender: '@beauty_guru',
    senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
    time: '10分钟前',
    read: false,
    relatedInfluencer: 'beauty_guru',
  },
  {
    id: '2',
    type: 'system',
    title: '触达活动已完成',
    content: '美妆品类夏季推广活动已完成发送，共触达120位达人',
    sender: '系统',
    time: '30分钟前',
    read: true,
  },
  {
    id: '3',
    type: 'task',
    title: '内容审核提醒',
    content: '@fashion_blogger 提交了新内容待审核',
    sender: '系统',
    time: '1小时前',
    read: true,
  },
  {
    id: '4',
    type: 'email',
    title: '收到 @tech_reviewer 的报价确认',
    content: '确认合作条款，报价 USD 500 已收到...',
    sender: '@tech_reviewer',
    senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Molly',
    time: '2小时前',
    read: false,
    relatedInfluencer: 'tech_reviewer',
  },
]

const mockTasks: Task[] = [
  {
    id: '1',
    title: '审核 @fashion_blogger 的内容',
    assignee: 'Alice',
    assigneeAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice',
    deadline: '今天 18:00',
    priority: 'high',
    status: 'pending',
  },
  {
    id: '2',
    title: '发送美妆品类达人邀约',
    assignee: 'Alice',
    assigneeAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice',
    deadline: '今天 17:00',
    priority: 'high',
    status: 'in_progress',
  },
  {
    id: '3',
    title: '更新 3C 品类达人资料',
    assignee: 'Bob',
    assigneeAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob',
    deadline: '明天 12:00',
    priority: 'medium',
    status: 'pending',
  },
  {
    id: '4',
    title: '导出本周数据报表',
    assignee: 'Charlie',
    assigneeAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Charlie',
    deadline: '周五 18:00',
    priority: 'low',
    status: 'completed',
  },
]

const mockTeamMembers = [
  { id: '1', name: 'Alice', role: '运营总监', status: 'online', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice' },
  { id: '2', name: 'Bob', role: '运营专员', status: 'online', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob' },
  { id: '3', name: 'Charlie', role: '运营专员', status: 'offline', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Charlie' },
  { id: '4', name: 'Diana', role: '数据分析师', status: 'online', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Diana' },
  { id: '5', name: 'Eve', role: '财务人员', status: 'offline', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Eve' },
]

export default function Collaboration() {
  const [activeTab, setActiveTab] = useState('messages')
  const [selectedMessages, setSelectedMessages] = useState<string[]>([])

  const unreadCount = mockMessages.filter((m) => !m.read).length

  const getMessageIcon = (type: string) => {
    switch (type) {
      case 'email': return <MailOutlined className="text-blue-500" />
      case 'system': return <BellOutlined className="text-orange-500" />
      case 'task': return <TeamOutlined className="text-purple-500" />
      default: return <MailOutlined />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'red'
      case 'medium': return 'orange'
      case 'low': return 'green'
      default: return 'default'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <ClockCircleOutlined className="text-gray-400" />
      case 'in_progress': return <ExclamationCircleOutlined className="text-blue-500" />
      case 'completed': return <CheckCircleOutlined className="text-green-500" />
      default: return null
    }
  }

  return (
    <div className="space-y-4">
      <Card bordered={false} className="shadow-sm">
        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          items={[
            {
              key: 'messages',
              label: (
                <span>
                  消息中心 <Badge count={unreadCount} size="small" />
                </span>
              ),
            },
            { key: 'tasks', label: '任务分配' },
            { key: 'team', label: '团队成员' },
          ]}
        />

        {activeTab === 'messages' && (
          <div className="flex gap-4">
            {/* 消息列表 */}
            <div className="flex-1">
              <div className="flex justify-between items-center mb-4">
                <Space>
                  <Checkbox
                    indeterminate={selectedMessages.length > 0 && selectedMessages.length < mockMessages.length}
                    checked={selectedMessages.length === mockMessages.length}
                    onChange={(e) => {
                      setSelectedMessages(e.target.checked ? mockMessages.map((m) => m.id) : [])
                    }}
                  />
                  <span className="text-gray-500">
                    {selectedMessages.length > 0 ? `已选择 ${selectedMessages.length} 项` : '全选'}
                  </span>
                </Space>
                <Space>
                  {selectedMessages.length > 0 && (
                    <Button size="small" onClick={() => message.success('标记为已读')}>标记已读</Button>
                  )}
                  <Input placeholder="搜索消息..." style={{ width: 200 }} />
                </Space>
              </div>

              <List
                dataSource={mockMessages}
                renderItem={(item) => (
                  <List.Item
                    className={`p-4 cursor-pointer hover:bg-gray-50 rounded ${!item.read ? 'bg-blue-50' : ''}`}
                    onClick={() => message.info(`查看消息: ${item.title}`)}
                  >
                    <List.Item.Meta
                      avatar={
                        <Checkbox
                          checked={selectedMessages.includes(item.id)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedMessages([...selectedMessages, item.id])
                            } else {
                              setSelectedMessages(selectedMessages.filter((id) => id !== item.id))
                            }
                          }}
                          onClick={(e) => e.stopPropagation()}
                        />
                      }
                      title={
                        <div className="flex items-center gap-2">
                          {getMessageIcon(item.type)}
                          <span className={!item.read ? 'font-bold' : ''}>{item.title}</span>
                          {!item.read && <Badge status="processing" />}
                        </div>
                      }
                      description={
                        <div>
                          <div className="text-gray-600">{item.content}</div>
                          <div className="text-gray-400 text-sm mt-1">{item.time}</div>
                        </div>
                      }
                    />
                  </List.Item>
                )}
              />
            </div>

            {/* 快捷操作 */}
            <div className="w-64 border-l pl-4">
              <h4 className="font-medium mb-4">快捷操作</h4>
              <Space direction="vertical" className="w-full">
                <Button icon={<SendOutlined />} block>新建消息</Button>
                <Button icon={<MailOutlined />} block>发送邮件</Button>
                <Button icon={<BellOutlined />} block>发送系统通知</Button>
              </Space>

              <Divider />

              <h4 className="font-medium mb-4">最近联系人</h4>
              <div className="space-y-2">
                {mockMessages
                  .filter((m) => m.senderAvatar)
                  .slice(0, 3)
                  .map((msg) => (
                    <div key={msg.id} className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded cursor-pointer">
                      <Avatar src={msg.senderAvatar} size="small" />
                      <span className="text-sm">{msg.sender}</span>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'tasks' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-medium">团队任务列表</h3>
              <Button type="primary" icon={<TeamOutlined />}>分配任务</Button>
            </div>
            <div className="space-y-3">
              {mockTasks.map((task) => (
                <Card key={task.id} size="small" className="hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-4">
                    <Checkbox onChange={() => message.info('任务状态更新')} />
                    <Avatar src={task.assigneeAvatar} size="small" />
                    <div className="flex-1">
                      <div className="font-medium">{task.title}</div>
                      <div className="text-sm text-gray-500">
                        负责人: {task.assignee} · {task.deadline}
                      </div>
                    </div>
                    <Tag color={getPriorityColor(task.priority)}>
                      {task.priority === 'high' ? '高' : task.priority === 'medium' ? '中' : '低'}
                    </Tag>
                    {getStatusIcon(task.status)}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'team' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-medium">团队成员 ({mockTeamMembers.length})</h3>
              <Button type="primary" icon={<UserOutlined />}>添加成员</Button>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {mockTeamMembers.map((member) => (
                <Card key={member.id} size="small" className="text-center hover:shadow-md transition-shadow">
                  <Badge
                    status={member.status === 'online' ? 'success' : 'default'}
                    text={member.status === 'online' ? '在线' : '离线'}
                    className="float-right"
                  />
                  <Avatar src={member.avatar} size={64} className="mb-3" />
                  <div className="font-medium">{member.name}</div>
                  <div className="text-gray-500 text-sm">{member.role}</div>
                  <div className="mt-3 flex justify-center gap-2">
                    <Button size="small">发消息</Button>
                    <Button size="small">分配任务</Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}

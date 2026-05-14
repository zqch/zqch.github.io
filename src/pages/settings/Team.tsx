import { useState } from 'react'
import { Card, Table, Button, Tag, Avatar, Space, Modal, Form, Input, Select, message, Popconfirm, Badge } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined, UserOutlined, MailOutlined, PhoneOutlined } from '@ant-design/icons'
import type { ColumnsType } from 'antd/es/table'

interface TeamMember {
  key: string
  id: string
  name: string
  avatar: string
  email: string
  phone: string
  role: string
  status: 'online' | 'offline'
  lastActive: string
}

const mockMembers: TeamMember[] = [
  {
    key: '1',
    id: 'USR001',
    name: 'Alice',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice',
    email: 'alice@company.com',
    phone: '+86 138 0000 0001',
    role: '运营总监',
    status: 'online',
    lastActive: '2026-05-14 17:30',
  },
  {
    key: '2',
    id: 'USR002',
    name: 'Bob',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob',
    email: 'bob@company.com',
    phone: '+86 138 0000 0002',
    role: '运营专员',
    status: 'online',
    lastActive: '2026-05-14 17:25',
  },
  {
    key: '3',
    id: 'USR003',
    name: 'Charlie',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Charlie',
    email: 'charlie@company.com',
    phone: '+86 138 0000 0003',
    role: '运营专员',
    status: 'offline',
    lastActive: '2026-05-14 16:00',
  },
  {
    key: '4',
    id: 'USR004',
    name: 'Diana',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Diana',
    email: 'diana@company.com',
    phone: '+86 138 0000 0004',
    role: '数据分析师',
    status: 'online',
    lastActive: '2026-05-14 17:20',
  },
  {
    key: '5',
    id: 'USR005',
    name: 'Eve',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Eve',
    email: 'eve@company.com',
    phone: '+86 138 0000 0005',
    role: '财务人员',
    status: 'offline',
    lastActive: '2026-05-13 18:00',
  },
]

const roleOptions = ['超级管理员', '运营总监', '运营专员', '数据分析师', '财务人员']

export default function SettingsTeam() {
  const [data, setData] = useState<TeamMember[]>(mockMembers)
  const [modalVisible, setModalVisible] = useState(false)
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null)
  const [form] = Form.useForm()

  const columns: ColumnsType<TeamMember> = [
    {
      title: '成员',
      key: 'member',
      width: 250,
      render: (_, record) => (
        <div className="flex items-center gap-3">
          <Badge status={record.status === 'online' ? 'success' : 'default'} />
          <Avatar src={record.avatar} icon={<UserOutlined />} />
          <div>
            <div className="font-medium">{record.name}</div>
            <div className="text-gray-400 text-sm">ID: {record.id}</div>
          </div>
        </div>
      ),
    },
    { title: '邮箱', dataIndex: 'email', key: 'email', width: 200 },
    { title: '电话', dataIndex: 'phone', key: 'phone', width: 150 },
    { title: '角色', dataIndex: 'role', key: 'role', width: 100 },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 80,
      render: (status: 'online' | 'offline') => (
        <Tag color={status === 'online' ? 'green' : 'default'}>
          {status === 'online' ? '在线' : '离线'}
        </Tag>
      ),
    },
    { title: '最后活跃', dataIndex: 'lastActive', key: 'lastActive', width: 150 },
    {
      title: '操作',
      key: 'action',
      width: 150,
      render: (_, record) => (
        <Space>
          <Button type="link" size="small" icon={<EditOutlined />} onClick={() => handleEdit(record)}>
            编辑
          </Button>
          <Popconfirm title="确认移除此成员？" onConfirm={() => handleDelete(record.key)}>
            <Button type="link" size="small" danger icon={<DeleteOutlined />}>
              移除
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ]

  const handleEdit = (member: TeamMember) => {
    setEditingMember(member)
    form.setFieldsValue(member)
    setModalVisible(true)
  }

  const handleAdd = () => {
    setEditingMember(null)
    form.resetFields()
    setModalVisible(true)
  }

  const handleDelete = (key: string) => {
    setData(data.filter((item) => item.key !== key))
    message.success('成员已移除')
  }

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      if (editingMember) {
        setData(data.map((item) =>
          item.key === editingMember.key ? { ...item, ...values } : item
        ))
        message.success('成员信息已更新')
      } else {
        const newMember: TeamMember = {
          key: String(data.length + 1),
          id: `USR${String(data.length + 1).padStart(3, '0')}`,
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${values.name}`,
          status: 'offline',
          lastActive: '-',
          ...values,
        }
        setData([...data, newMember])
        message.success('成员已添加')
      }
      setModalVisible(false)
    })
  }

  return (
    <div className="space-y-4">
      <Card bordered={false} className="shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-lg font-medium m-0">团队成员</h2>
            <p className="text-gray-500 text-sm mt-1">管理团队成员和权限分配</p>
          </div>
          <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
            添加成员
          </Button>
        </div>
        <Table columns={columns} dataSource={data} pagination={false} size="middle" />
      </Card>

      <Card bordered={false} className="shadow-sm">
        <h2 className="text-lg font-medium mb-4">团队统计</h2>
        <div className="grid grid-cols-4 gap-4">
          <Card size="small" className="text-center">
            <div className="text-2xl font-bold text-primary-500">{data.length}</div>
            <div className="text-gray-500">总成员数</div>
          </Card>
          <Card size="small" className="text-center">
            <div className="text-2xl font-bold text-green-500">
              {data.filter((m) => m.status === 'online').length}
            </div>
            <div className="text-gray-500">在线成员</div>
          </Card>
          <Card size="small" className="text-center">
            <div className="text-2xl font-bold text-orange-500">
              {data.filter((m) => m.role === '运营专员').length}
            </div>
            <div className="text-gray-500">运营人员</div>
          </Card>
          <Card size="small" className="text-center">
            <div className="text-2xl font-bold text-purple-500">1</div>
            <div className="text-gray-500">管理员</div>
          </Card>
        </div>
      </Card>

      <Modal
        title={editingMember ? '编辑成员' : '添加成员'}
        open={modalVisible}
        onOk={handleSubmit}
        onCancel={() => setModalVisible(false)}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="姓名" rules={[{ required: true, message: '请输入姓名' }]}>
            <Input prefix={<UserOutlined />} placeholder="请输入姓名" />
          </Form.Item>
          <Form.Item name="email" label="邮箱" rules={[{ required: true, message: '请输入邮箱' }]}>
            <Input prefix={<MailOutlined />} placeholder="请输入邮箱" />
          </Form.Item>
          <Form.Item name="phone" label="电话">
            <Input prefix={<PhoneOutlined />} placeholder="请输入电话" />
          </Form.Item>
          <Form.Item name="role" label="角色" rules={[{ required: true, message: '请选择角色' }]}>
            <Select placeholder="请选择角色">
              {roleOptions.map((role) => (
                <Select.Option key={role} value={role}>{role}</Select.Option>
              ))}
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

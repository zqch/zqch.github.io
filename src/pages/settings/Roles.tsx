import { useState } from 'react'
import { Card, Table, Button, Tag, Space, Modal, Form, Input, Select, Checkbox, Tree, message, Popconfirm } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined, LockOutlined } from '@ant-design/icons'
import type { ColumnsType } from 'antd/es/table'

interface Role {
  key: string
  id: string
  name: string
  description: string
  memberCount: number
  permissions: string[]
}

const mockRoles: Role[] = [
  {
    key: '1',
    id: 'ROLE001',
    name: '超级管理员',
    description: '拥有系统所有权限',
    memberCount: 2,
    permissions: ['all'],
  },
  {
    key: '2',
    id: 'ROLE002',
    name: '运营总监',
    description: '全模块读写，可查看数据报表',
    memberCount: 1,
    permissions: ['dashboard', 'influencers', 'categories', 'outreach', 'content', 'analytics'],
  },
  {
    key: '3',
    id: 'ROLE003',
    name: '运营专员',
    description: '达人库、触达管理、内容协作的增删改查',
    memberCount: 3,
    permissions: ['influencers', 'outreach', 'content'],
  },
  {
    key: '4',
    id: 'ROLE004',
    name: '数据分析师',
    description: '仅数据追踪模块的读写权限',
    memberCount: 1,
    permissions: ['analytics'],
  },
  {
    key: '5',
    id: 'ROLE005',
    name: '财务人员',
    description: '仅合同/报价相关模块读写',
    memberCount: 1,
    permissions: ['payments'],
  },
]

const allPermissions = [
  { key: 'dashboard', label: '首页仪表盘' },
  { key: 'influencers', label: '达人库管理' },
  { key: 'categories', label: '品类管理' },
  { key: 'outreach', label: '触达管理' },
  { key: 'content', label: '内容协作' },
  { key: 'analytics', label: '数据追踪' },
  { key: 'collaboration', label: '协作中心' },
  { key: 'settings', label: '系统设置' },
  { key: 'payments', label: '财务模块' },
  { key: 'export', label: '数据导出' },
]

export default function SettingsRoles() {
  const [data, setData] = useState<Role[]>(mockRoles)
  const [modalVisible, setModalVisible] = useState(false)
  const [editingRole, setEditingRole] = useState<Role | null>(null)
  const [form] = Form.useForm()

  const columns: ColumnsType<Role> = [
    { title: '角色ID', dataIndex: 'id', key: 'id', width: 100 },
    { title: '角色名称', dataIndex: 'name', key: 'name', width: 120 },
    { title: '描述', dataIndex: 'description', key: 'description' },
    {
      title: '成员数',
      dataIndex: 'memberCount',
      key: 'memberCount',
      width: 80,
      render: (count: number) => <Tag>{count} 人</Tag>,
    },
    {
      title: '权限',
      dataIndex: 'permissions',
      key: 'permissions',
      render: (perms: string[]) => (
        <Space wrap>
          {perms.includes('all') ? (
            <Tag color="red" icon={<LockOutlined />}>全部权限</Tag>
          ) : (
            perms.map((p) => {
              const perm = allPermissions.find((ap) => ap.key === p)
              return perm ? <Tag key={p}>{perm.label}</Tag> : null
            })
          )}
        </Space>
      ),
    },
    {
      title: '操作',
      key: 'action',
      width: 120,
      render: (_, record) => (
        <Space>
          <Button type="link" size="small" icon={<EditOutlined />} onClick={() => handleEdit(record)}>
            编辑
          </Button>
          {record.id !== 'ROLE001' && (
            <Popconfirm title="确认删除此角色？" onConfirm={() => handleDelete(record.key)}>
              <Button type="link" size="small" danger icon={<DeleteOutlined />}>
                删除
              </Button>
            </Popconfirm>
          )}
        </Space>
      ),
    },
  ]

  const handleEdit = (role: Role) => {
    setEditingRole(role)
    form.setFieldsValue({
      name: role.name,
      description: role.description,
      permissions: role.permissions,
    })
    setModalVisible(true)
  }

  const handleAdd = () => {
    setEditingRole(null)
    form.resetFields()
    setModalVisible(true)
  }

  const handleDelete = (key: string) => {
    setData(data.filter((item) => item.key !== key))
    message.success('角色已删除')
  }

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      if (editingRole) {
        setData(data.map((item) =>
          item.key === editingRole.key ? { ...item, ...values } : item
        ))
        message.success('角色更新成功')
      } else {
        const newRole: Role = {
          key: String(data.length + 1),
          id: `ROLE${String(data.length + 1).padStart(3, '0')}`,
          ...values,
          memberCount: 0,
        }
        setData([...data, newRole])
        message.success('角色创建成功')
      }
      setModalVisible(false)
    })
  }

  return (
    <div className="space-y-4">
      <Card bordered={false} className="shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-lg font-medium m-0">角色列表</h2>
            <p className="text-gray-500 text-sm mt-1">管理系统中的角色和权限</p>
          </div>
          <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
            添加角色
          </Button>
        </div>
        <Table columns={columns} dataSource={data} pagination={false} size="middle" />
      </Card>

      <Card bordered={false} className="shadow-sm">
        <h2 className="text-lg font-medium mb-4">权限说明</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {allPermissions.map((perm) => (
            <Card key={perm.key} size="small" className="bg-gray-50">
              <Tag color="blue">{perm.label}</Tag>
              <div className="text-gray-500 text-sm mt-2">
                描述该权限的具体功能说明...
              </div>
            </Card>
          ))}
        </div>
      </Card>

      <Modal
        title={editingRole ? '编辑角色' : '添加角色'}
        open={modalVisible}
        onOk={handleSubmit}
        onCancel={() => setModalVisible(false)}
        width={600}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="角色名称" rules={[{ required: true, message: '请输入角色名称' }]}>
            <Input placeholder="请输入角色名称" />
          </Form.Item>
          <Form.Item name="description" label="角色描述">
            <Input.TextArea rows={2} placeholder="请输入角色描述" />
          </Form.Item>
          <Form.Item name="permissions" label="权限配置">
            <Checkbox.Group className="grid grid-cols-2 gap-2">
              {allPermissions.map((perm) => (
                <Checkbox key={perm.key} value={perm.key}>
                  {perm.label}
                </Checkbox>
              ))}
            </Checkbox.Group>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

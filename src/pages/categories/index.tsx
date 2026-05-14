import { Card, Table, Button, Tag, Space, Modal, Form, Input, InputNumber, message } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons'
import type { ColumnsType } from 'antd/es/table'
import { useState } from 'react'

interface Category {
  key: string
  id: string
  name: string
  description: string
  influencerCount: number
  status: 'active' | 'inactive'
}

const mockCategories: Category[] = [
  { key: '1', id: 'CAT001', name: '美妆护肤', description: '涵盖护肤品、化妆品、美容仪器等', influencerCount: 328, status: 'active' },
  { key: '2', id: 'CAT002', name: '服饰时尚', description: '服装、鞋包、配饰等', influencerCount: 256, status: 'active' },
  { key: '3', id: 'CAT003', name: '3C科技', description: '手机、电脑、数码配件等', influencerCount: 189, status: 'active' },
  { key: '4', id: 'CAT004', name: '家居生活', description: '家居用品、收纳、装修等', influencerCount: 145, status: 'active' },
  { key: '5', id: 'CAT005', name: '母婴用品', description: '婴儿用品、奶粉、童装等', influencerCount: 98, status: 'active' },
  { key: '6', id: 'CAT006', name: '运动健身', description: '运动装备、健身教程等', influencerCount: 167, status: 'inactive' },
]

export default function Categories() {
  const [data, setData] = useState<Category[]>(mockCategories)
  const [modalVisible, setModalVisible] = useState(false)
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)
  const [form] = Form.useForm()

  const columns: ColumnsType<Category> = [
    { title: '品类ID', dataIndex: 'id', key: 'id', width: 100 },
    { title: '品类名称', dataIndex: 'name', key: 'name', width: 120 },
    { title: '描述', dataIndex: 'description', key: 'description' },
    {
      title: '达人数量',
      dataIndex: 'influencerCount',
      key: 'influencerCount',
      width: 100,
      sorter: (a, b) => a.influencerCount - b.influencerCount,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 80,
      render: (status: 'active' | 'inactive') => (
        <Tag color={status === 'active' ? 'green' : 'default'}>
          {status === 'active' ? '启用' : '禁用'}
        </Tag>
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
          <Button type="link" size="small" danger icon={<DeleteOutlined />}>
            删除
          </Button>
        </Space>
      ),
    },
  ]

  const handleEdit = (category: Category) => {
    setEditingCategory(category)
    form.setFieldsValue(category)
    setModalVisible(true)
  }

  const handleAdd = () => {
    setEditingCategory(null)
    form.resetFields()
    setModalVisible(true)
  }

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      if (editingCategory) {
        setData(data.map((item) =>
          item.key === editingCategory.key ? { ...item, ...values } : item
        ))
        message.success('品类更新成功')
      } else {
        const newCategory: Category = {
          key: String(data.length + 1),
          id: `CAT${String(data.length + 1).padStart(3, '0')}`,
          ...values,
          influencerCount: 0,
        }
        setData([...data, newCategory])
        message.success('品类添加成功')
      }
      setModalVisible(false)
    })
  }

  return (
    <div className="space-y-4">
      <Card bordered={false} className="shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-medium m-0">品类列表</h2>
          <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
            添加品类
          </Button>
        </div>
        <Table
          columns={columns}
          dataSource={data}
          pagination={false}
          size="middle"
        />
      </Card>

      <Modal
        title={editingCategory ? '编辑品类' : '添加品类'}
        open={modalVisible}
        onOk={handleSubmit}
        onCancel={() => setModalVisible(false)}
        okText="确定"
        cancelText="取消"
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="品类名称" rules={[{ required: true, message: '请输入品类名称' }]}>
            <Input placeholder="请输入品类名称" />
          </Form.Item>
          <Form.Item name="description" label="描述">
            <Input.TextArea rows={3} placeholder="请输入品类描述" />
          </Form.Item>
          <Form.Item name="status" label="状态" initialValue="active">
            <Tag color="green">启用</Tag>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

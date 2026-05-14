import { Card, Form, Input, Button, Avatar, Divider, message, Switch, Select, Radio, Space } from 'antd'
import { UserOutlined, SaveOutlined, MailOutlined, LockOutlined, PhoneOutlined, GlobalOutlined } from '@ant-design/icons'

export default function SettingsAccount() {
  const [form] = Form.useForm()

  const handleSave = () => {
    message.success('账户信息已保存')
  }

  return (
    <div className="space-y-4 max-w-3xl">
      <Card title="基本信息" bordered={false} className="shadow-sm">
        <div className="flex items-start gap-6 mb-6">
          <Avatar size={80} icon={<UserOutlined />} />
          <div>
            <h3 className="font-medium mb-2">品牌Logo</h3>
            <Space>
              <Button size="small">上传新Logo</Button>
              <Button size="small" type="text" danger>删除</Button>
            </Space>
          </div>
        </div>
        <Form form={form} layout="vertical" initialValues={{
          brandName: '某出海品牌',
          brandDesc: '专注于美妆护肤品的出海品牌，致力于为全球消费者提供高品质产品',
          website: 'https://www.example-brand.com',
          email: 'contact@example-brand.com',
          phone: '+86 400-123-4567',
          address: '深圳市南山区科技园',
        }}>
          <Form.Item label="品牌名称" name="brandName">
            <Input />
          </Form.Item>
          <Form.Item label="品牌描述" name="brandDesc">
            <Input.TextArea rows={3} />
          </Form.Item>
          <Form.Item label="官方网站" name="website">
            <Input prefix={<GlobalOutlined />} />
          </Form.Item>
          <Divider />
          <Form.Item label="联系人邮箱" name="email">
            <Input prefix={<MailOutlined />} />
          </Form.Item>
          <Form.Item label="联系电话" name="phone">
            <Input prefix={<PhoneOutlined />} />
          </Form.Item>
          <Form.Item label="公司地址" name="address">
            <Input />
          </Form.Item>
          <Form.Item>
            <Button type="primary" icon={<SaveOutlined />} onClick={handleSave}>保存修改</Button>
          </Form.Item>
        </Form>
      </Card>

      <Card title="安全设置" bordered={false} className="shadow-sm">
        <Form layout="vertical">
          <Form.Item label="当前密码">
            <Input.Password prefix={<LockOutlined />} placeholder="请输入当前密码" />
          </Form.Item>
          <Form.Item label="新密码">
            <Input.Password prefix={<LockOutlined />} placeholder="请输入新密码" />
          </Form.Item>
          <Form.Item label="确认新密码">
            <Input.Password prefix={<LockOutlined />} placeholder="请再次输入新密码" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" icon={<SaveOutlined />}>修改密码</Button>
          </Form.Item>
        </Form>
      </Card>

      <Card title="通知偏好" bordered={false} className="shadow-sm">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">邮件通知</div>
              <div className="text-gray-500 text-sm">接收重要事项的邮件通知</div>
            </div>
            <Switch defaultChecked />
          </div>
          <Divider />
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">短信通知</div>
              <div className="text-gray-500 text-sm">接收紧急事项的短信通知</div>
            </div>
            <Switch />
          </div>
          <Divider />
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">站内通知</div>
              <div className="text-gray-500 text-sm">接收系统站内消息</div>
            </div>
            <Switch defaultChecked />
          </div>
        </div>
      </Card>
    </div>
  )
}

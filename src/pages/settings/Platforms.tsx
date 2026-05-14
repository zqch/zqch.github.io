import { Card, Button, Tag, Space, message, Descriptions, Divider } from 'antd'
import { InstagramOutlined, FacebookOutlined, LinkOutlined, DisconnectOutlined, CheckCircleOutlined } from '@ant-design/icons'

const mockPlatforms = [
  {
    id: '1',
    name: 'Instagram',
    icon: <InstagramOutlined style={{ fontSize: 24, color: '#E4405F' }} />,
    status: 'connected',
    account: '@brand_official',
    accountId: '17841400000000000',
    connectedTime: '2026-01-15',
  },
  {
    id: '2',
    name: 'Facebook',
    icon: <FacebookOutlined style={{ fontSize: 24, color: '#1877F2' }} />,
    status: 'connected',
    account: 'Brand Official Page',
    accountId: '123456789012345',
    connectedTime: '2026-01-15',
  },
]

export default function SettingsPlatforms() {
  const handleConnect = (platform: string) => {
    message.info(`正在连接 ${platform} 账号...（模拟）`)
  }

  const handleDisconnect = (platform: string) => {
    message.warning(`已断开 ${platform} 连接`)
  }

  return (
    <div className="space-y-4 max-w-4xl">
      <Card bordered={false} className="shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-lg font-medium m-0">已集成的社交平台</h2>
            <p className="text-gray-500 text-sm mt-1">连接您的社交媒体账号以同步达人数据</p>
          </div>
        </div>

        <div className="space-y-4">
          {mockPlatforms.map((platform) => (
            <Card key={platform.id} size="small" className="bg-gray-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {platform.icon}
                  <div>
                    <div className="font-medium flex items-center gap-2">
                      {platform.name}
                      <Tag color="green" icon={<CheckCircleOutlined />}>已连接</Tag>
                    </div>
                    <div className="text-gray-500 text-sm">
                      账号: {platform.account}
                    </div>
                    <div className="text-gray-400 text-xs">
                      连接时间: {platform.connectedTime}
                    </div>
                  </div>
                </div>
                <Space>
                  <Button icon={<LinkOutlined />}>重新授权</Button>
                  <Button danger icon={<DisconnectOutlined />} onClick={() => handleDisconnect(platform.name)}>
                    断开连接
                  </Button>
                </Space>
              </div>
            </Card>
          ))}
        </div>
      </Card>

      <Card bordered={false} className="shadow-sm">
        <div className="mb-6">
          <h2 className="text-lg font-medium m-0">可集成的平台</h2>
          <p className="text-gray-500 text-sm mt-1">点击连接以授权平台访问</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card size="small" className="text-center hover:shadow-md transition-shadow cursor-pointer">
            <InstagramOutlined style={{ fontSize: 32, color: '#E4405F' }} className="mb-2" />
            <div className="font-medium">Instagram</div>
            <Button type="link" size="small" onClick={() => handleConnect('Instagram')}>连接</Button>
          </Card>
          <Card size="small" className="text-center hover:shadow-md transition-shadow cursor-pointer">
            <FacebookOutlined style={{ fontSize: 32, color: '#1877F2' }} className="mb-2" />
            <div className="font-medium">Facebook</div>
            <Button type="link" size="small" onClick={() => handleConnect('Facebook')}>连接</Button>
          </Card>
        </div>
      </Card>

      <Card bordered={false} className="shadow-sm">
        <h2 className="text-lg font-medium mb-4">API配置</h2>
        <Descriptions column={1} bordered size="small">
          <Descriptions.Item label="Instagram Graph API">
            <Tag color="green">已配置</Tag>
          </Descriptions.Item>
          <Descriptions.Item label="Facebook Graph API">
            <Tag color="green">已配置</Tag>
          </Descriptions.Item>
          <Descriptions.Item label="最后同步时间">
            2026-05-14 10:30:00
          </Descriptions.Item>
        </Descriptions>
        <div className="mt-4">
          <Button>同步数据</Button>
        </div>
      </Card>
    </div>
  )
}

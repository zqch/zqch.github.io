import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, Layout, Avatar, Dropdown, Badge } from 'antd'
import type { MenuProps } from 'antd'
import {
  DashboardOutlined,
  TeamOutlined,
  AppstoreOutlined,
  SendOutlined,
  FileTextOutlined,
  BarChartOutlined,
  MessageOutlined,
  SettingOutlined,
  BellOutlined,
  UserOutlined,
  LogoutOutlined,
} from '@ant-design/icons'

const { Header, Sider, Content } = Layout

const menuItems = [
  { key: '/dashboard', icon: <DashboardOutlined />, label: <Link to="/dashboard">首页仪表盘</Link> },
  { key: '/influencers', icon: <TeamOutlined />, label: <Link to="/influencers">达人库管理</Link> },
  { key: '/categories', icon: <AppstoreOutlined />, label: <Link to="/categories">品类管理</Link> },
  { key: '/outreach', icon: <SendOutlined />, label: <Link to="/outreach">触达管理</Link> },
  { key: '/content', icon: <FileTextOutlined />, label: <Link to="/content">内容协作</Link> },
  { key: '/analytics', icon: <BarChartOutlined />, label: <Link to="/analytics">数据追踪</Link> },
  { key: '/collaboration', icon: <MessageOutlined />, label: <Link to="/collaboration">协作中心</Link> },
  {
    key: 'settings-group',
    label: '系统设置',
    icon: <SettingOutlined />,
    children: [
      { key: '/settings/account', label: <Link to="/settings/account">账户信息</Link> },
      { key: '/settings/platforms', label: <Link to="/settings/platforms">平台集成</Link> },
      { key: '/settings/roles', label: <Link to="/settings/roles">角色权限</Link> },
      { key: '/settings/team', label: <Link to="/settings/team">团队管理</Link> },
    ],
  },
]

const userMenuItems: MenuProps['items'] = [
  { key: 'profile', label: '个人中心' },
  { key: 'settings', label: <Link to="/settings/account">账号设置</Link> },
  { type: 'divider' },
  { key: 'logout', label: '退出登录', icon: <LogoutOutlined /> },
]

export default function MainLayout() {
  const location = useLocation()
  const navigate = useNavigate()

  const getSelectedKeys = () => {
    const path = location.pathname
    if (path.startsWith('/settings')) {
      return [path]
    }
    return [path]
  }

  const getOpenKeys = () => {
    if (location.pathname.startsWith('/settings')) {
      return ['settings-group']
    }
    return []
  }

  return (
    <Layout className="min-h-screen">
      <Sider
        width={240}
        className="bg-white"
        style={{ borderRight: '1px solid #f0f0f0' }}
      >
        <div className="h-16 flex items-center justify-center border-b border-gray-100">
          <div className="text-xl font-bold text-primary-600">
            Influencer CRM
          </div>
        </div>
        <Menu
          mode="inline"
          selectedKeys={getSelectedKeys()}
          defaultOpenKeys={getOpenKeys()}
          items={menuItems}
          className="border-none"
        />
      </Sider>
      <Layout>
        <Header className="bg-white px-6 flex items-center justify-between" style={{ borderBottom: '1px solid #f0f0f0' }}>
          <div className="text-gray-400">达人管理平台</div>
          <div className="flex items-center gap-4">
            <Badge count={5}>
              <BellOutlined className="text-xl text-gray-500 cursor-pointer" />
            </Badge>
            <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
              <div className="flex items-center gap-2 cursor-pointer">
                <Avatar size="small" icon={<UserOutlined />} />
                <span>管理员</span>
              </div>
            </Dropdown>
          </div>
        </Header>
        <Content className="p-6 bg-gray-50">
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  )
}

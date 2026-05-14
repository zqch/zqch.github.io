// 路由类型定义
export interface RouteConfig {
  path: string
  name: string
  icon?: string
  children?: RouteConfig[]
}

// 路由配置
export const routes: RouteConfig[] = [
  {
    path: '/dashboard',
    name: '首页仪表盘',
    icon: 'DashboardOutlined',
  },
  {
    path: '/influencers',
    name: '达人库管理',
    icon: 'TeamOutlined',
  },
  {
    path: '/categories',
    name: '品类管理',
    icon: 'AppstoreOutlined',
  },
  {
    path: '/outreach',
    name: '触达管理',
    icon: 'SendOutlined',
  },
  {
    path: '/content',
    name: '内容协作',
    icon: 'FileTextOutlined',
  },
  {
    path: '/analytics',
    name: '数据追踪',
    icon: 'BarChartOutlined',
  },
  {
    path: '/collaboration',
    name: '协作中心',
    icon: 'MessageOutlined',
  },
  {
    path: '/settings',
    name: '系统设置',
    icon: 'SettingOutlined',
    children: [
      { path: '/settings/account', name: '账户信息' },
      { path: '/settings/platforms', name: '平台集成' },
      { path: '/settings/roles', name: '角色权限' },
      { path: '/settings/team', name: '团队管理' },
      { path: '/settings/notifications', name: '通知设置' },
      { path: '/settings/backup', name: '数据备份' },
    ],
  },
]

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import MainLayout from './components/Layout/MainLayout'

// 页面组件
import Dashboard from './pages/Dashboard'
import Influencers from './pages/influencers'
import InfluencerDetail from './pages/influencers/Detail'
import Categories from './pages/categories'
import Outreach from './pages/outreach'
import Content from './pages/content'
import Analytics from './pages/analytics'
import Collaboration from './pages/collaboration'
import SettingsAccount from './pages/settings/Account'
import SettingsPlatforms from './pages/settings/Platforms'
import SettingsRoles from './pages/settings/Roles'
import SettingsTeam from './pages/settings/Team'

function App() {
  return (
    <ConfigProvider locale={zhCN}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="influencers" element={<Influencers />} />
            <Route path="influencers/:id" element={<InfluencerDetail />} />
            <Route path="categories" element={<Categories />} />
            <Route path="outreach" element={<Outreach />} />
            <Route path="content" element={<Content />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="collaboration" element={<Collaboration />} />
            <Route path="settings/account" element={<SettingsAccount />} />
            <Route path="settings/platforms" element={<SettingsPlatforms />} />
            <Route path="settings/roles" element={<SettingsRoles />} />
            <Route path="settings/team" element={<SettingsTeam />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ConfigProvider>
  )
}

export default App

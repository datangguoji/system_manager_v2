import React, { useState } from 'react'
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom'
import { Layout, Menu } from 'antd'

// 导入三个页面组件
import PermissionResourcePage from './pages/PermissionResourcePage'
import AdminUserPage from './pages/AdminUserPage'
import RoleManagementPage from './pages/RoleManagementPage'

const { Header, Sider, Content } = Layout

// 导航菜单组件
const NavigationMenu = () => {
  const navigate = useNavigate();
  const [activeKey, setActiveKey] = useState('1');

  const handleMenuClick = (e) => {
    setActiveKey(e.key);
    // 根据菜单项进行路由跳转
    const routeMap = {
      '1': '/users',
      '2': '/roles',
      '3': '/permissions'
    };
    navigate(routeMap[e.key] || '/users');
  };

  // 使用items属性而不是children
  const menuItems = [
    {
      key: '1',
      label: <Link to="/users">用户管理</Link>
    },
    {
      key: '2', 
      label: <Link to="/roles">角色管理</Link>
    },
    {
      key: '3',
      label: <Link to="/permissions">权限资源管理</Link>
    }
  ];

  return (
    <Sider width={200} theme="dark">
      <Menu 
        mode="inline" 
        style={{ height: '100%', borderRight: 0 }} 
        selectedKeys={[activeKey]} 
        onClick={handleMenuClick}
        items={menuItems}
      />
    </Sider>
  );
};

// 主应用组件
const App = () => {
  return (
    <BrowserRouter>
      <Layout style={{ minHeight: '100vh' }}>
        <Header className="header" style={{ background: '#fff', padding: 0, textAlign: 'center', fontSize: '18px', fontWeight: 'bold' }}>
          后台管理系统
        </Header>
        <Layout>
          <NavigationMenu />
          <Layout style={{ padding: '24px' }}>
            <Content style={{ background: '#fff', padding: 24, minHeight: 280 }}>
              <Routes>
                <Route path="/users" element={<AdminUserPage />} />
                <Route path="/roles" element={<RoleManagementPage />} />
                <Route path="/permissions" element={<PermissionResourcePage />} />
                <Route path="*" element={<AdminUserPage />} />
              </Routes>
            </Content>
          </Layout>
        </Layout>
      </Layout>
    </BrowserRouter>
  );
};

export default App;
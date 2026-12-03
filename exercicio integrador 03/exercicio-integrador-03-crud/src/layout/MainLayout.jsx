import { useEffect, useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Layout, Menu, Drawer, Button, Grid } from 'antd';
import { UserAddOutlined, UnorderedListOutlined, MenuOutlined } from '@ant-design/icons';

const { Header, Content, Footer } = Layout;
const { useBreakpoint } = Grid;

export default function MainLayout() {
  const location = useLocation();
  const screens = useBreakpoint();
  const isMobile = !screens.md;
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  const selectedKey =
    location.pathname.startsWith('/listar') ||
    location.pathname.startsWith('/visualizar') ||
    location.pathname.startsWith('/editar')
      ? '/listar'
      : '/cadastrar';

  const menuItems = [
    {
      key: '/cadastrar',
      icon: <UserAddOutlined />,
      label: <Link to="/cadastrar">Cadastrar</Link>,
    },
    {
      key: '/listar',
      icon: <UnorderedListOutlined />,
      label: <Link to="/listar">Listar</Link>,
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingInline: 24,
        }}
      >
        <div style={{ color: '#fff', fontWeight: 600, fontSize: 16 }}>
          Cadastro PF / PJ (POO + React)
        </div>

        {isMobile ? (
          <>
            <Button
              type="text"
              icon={<MenuOutlined style={{ color: '#fff', fontSize: 20 }} />}
              onClick={() => setDrawerOpen(true)}
            />
            <Drawer
              title="Navegação"
              placement="right"
              open={drawerOpen}
              onClose={() => setDrawerOpen(false)}
            >
              <Menu
                mode="vertical"
                selectedKeys={[selectedKey]}
                items={menuItems}
              />
            </Drawer>
          </>
        ) : (
          <Menu
            theme="dark"
            mode="horizontal"
            selectedKeys={[selectedKey]}
            items={menuItems}
            style={{ minWidth: 240, justifyContent: 'flex-end' }}
          />
        )}
      </Header>

      <Content style={{ padding: 24, maxWidth: 1200, width: '100%', margin: '0 auto', flex: 1 }}>
        <Outlet />
      </Content>

      <Footer style={{ textAlign: 'center' }}>
        Exercício Integrador 03 — Domínio POO, ReactJS, Ant Design &amp; localStorage
      </Footer>
    </Layout>
  );
}

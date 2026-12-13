import React from 'react';
import { Layout, Breadcrumb, Button, Space, Segmented, Avatar } from 'antd';
import { 
  PlusOutlined, 
  UnorderedListOutlined, 
  AppstoreOutlined,
  UserOutlined,
  MenuUnfoldOutlined,
  MenuFoldOutlined
} from '@ant-design/icons';

const { Header } = Layout;

const TopHeader = ({ collapsed, setCollapsed, view, setView, onUploadClick, pathStack, onBreadcrumbClick, currentUser }) => {
  const breadcrumbItems = [
    { 
      title: 'My Drive', 
      className: 'breadcrumb-link',
      onClick: () => onBreadcrumbClick(null) 
    },
    ...pathStack.map((folder, index) => ({
      title: folder.name,
      className: index === pathStack.length - 1 ? '' : 'breadcrumb-link',
      onClick: () => onBreadcrumbClick(folder.id)
    }))
  ];

  return (
    <Header>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <Button
          type="text"
          icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onClick={() => setCollapsed(!collapsed)}
          style={{ fontSize: '16px', width: 64, height: 64 }}
        />
        <Breadcrumb items={breadcrumbItems} />
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <Segmented
          options={[
            { label: 'List', value: 'list', icon: <UnorderedListOutlined /> },
            { label: 'Grid', value: 'grid', icon: <AppstoreOutlined /> },
          ]}
          value={view}
          onChange={setView}
          style={{ backgroundColor: '#F1F5F9', padding: '2px' }}
        />
        
        <Space size="middle">
          <Button 
            type="primary" 
            icon={<PlusOutlined />} 
            size="large"
            onClick={onUploadClick}
            style={{ 
              height: '42px', 
              boxShadow: '0 4px 14px 0 rgba(56, 189, 248, 0.39)',
              fontWeight: 600,
              padding: '0 24px'
            }}
          >
            Upload
          </Button>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
            <span style={{ color: '#64748B', fontSize: '14px', fontWeight: 500 }}>{currentUser?.name || 'User'}</span>
            <Avatar 
              style={{ 
                backgroundColor: '#38BDF8', 
                border: '2px solid white',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
              }} 
            >
              {(currentUser?.name || 'U').charAt(0).toUpperCase()}
            </Avatar>
          </div>
        </Space>
      </div>
    </Header>
  );
};

export default TopHeader;

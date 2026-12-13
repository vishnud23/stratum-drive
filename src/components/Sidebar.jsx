import React from 'react';
import { Layout, Menu, Progress, Input } from 'antd';
import { 
  FileOutlined, 
  ClockCircleOutlined, 
  ShareAltOutlined, 
  DeleteOutlined,
  SearchOutlined,
  LogoutOutlined,
  UserOutlined
} from '@ant-design/icons';
import { HardDrive } from 'lucide-react';

const { Sider } = Layout;

const Sidebar = ({ 
  collapsed, 
  activeSection, 
  onSectionChange, 
  searchValue, 
  onSearchChange, 
  storageStats,
  currentUser,
  onLogout
}) => {
  return (
    <Sider
      trigger={null}
      collapsible
      collapsed={collapsed}
      width={260}
      style={{
        height: '100vh',
        position: 'fixed',
        left: 0,
        top: 0,
        bottom: 0,
        zIndex: 1000,
      }}
    >
      <div className="logo-container" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ 
          width: '36px', 
          height: '36px', 
          background: 'linear-gradient(135deg, #38BDF8 0%, #0EA5E9 100%)', 
          borderRadius: '10px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(56, 189, 248, 0.4)'
        }}>
          <HardDrive size={20} color="white" />
        </div>
        {!collapsed && (
          <span style={{ 
            color: 'white', 
            fontSize: '20px', 
            fontWeight: 800, 
            letterSpacing: '-0.5px',
            background: 'linear-gradient(to right, #FFFFFF, #94A3B8)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Stratum
          </span>
        )}
      </div>

      {!collapsed && (
        <div style={{ padding: '0 16px 24px 16px' }}>
          <Input 
            prefix={<SearchOutlined style={{ color: '#64748B' }} />} 
            placeholder="Search files, folders..." 
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            style={{ 
              backgroundColor: '#1E293B', 
              border: 'none', 
              color: 'white',
              borderRadius: '8px'
            }}
          />
        </div>
      )}

      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[activeSection]}
        onClick={({ key }) => onSectionChange(key)}
        items={[
          {
            key: 'all',
            icon: <FileOutlined />,
            label: 'All Files',
          },
          {
            key: 'recent',
            icon: <ClockCircleOutlined />,
            label: 'Recent',
          },
          {
            key: 'shared',
            icon: <ShareAltOutlined />,
            label: 'Shared',
          },
          {
            key: 'trash',
            icon: <DeleteOutlined />,
            label: 'Trash',
          },
        ]}
      />

      {!collapsed && (
        <div style={{ 
          position: 'absolute', 
          bottom: 0, 
          width: '100%', 
          paddingBottom: '24px',
          background: 'rgba(15, 23, 42, 0.8)',
          backdropFilter: 'blur(10px)'
        }}>
          <div style={{ 
            padding: '16px 24px', 
            borderTop: '1px solid rgba(255, 255, 255, 0.05)',
            marginBottom: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ 
                width: '32px', 
                height: '32px', 
                borderRadius: '50%', 
                background: '#1E293B', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                border: '1px solid rgba(255,255,255,0.1)'
              }}>
                <UserOutlined style={{ color: '#38BDF8' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ color: 'white', fontSize: '13px', fontWeight: 600 }}>{currentUser?.name || 'User'}</span>
                <span style={{ color: '#64748B', fontSize: '11px' }}>Pro Account</span>
              </div>
            </div>
            <LogoutOutlined 
              style={{ color: '#64748B', cursor: 'pointer', fontSize: '16px' }} 
              onClick={onLogout}
              className="logout-btn"
            />
          </div>

          <div style={{ padding: '0 24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ color: '#94A3B8', fontSize: '12px' }}>Storage Usage</span>
              <span style={{ color: 'white', fontSize: '12px', fontWeight: 600 }}>{storageStats.percentage}%</span>
            </div>
            <Progress 
              percent={storageStats.percentage} 
              showInfo={false} 
              strokeColor="#38BDF8" 
              railColor="#1E293B"
              size="small"
            />
            <div style={{ marginTop: '8px', color: '#64748B', fontSize: '11px' }}>
              {storageStats.used} GB of {storageStats.total} GB used
            </div>
          </div>
        </div>
      )}
      
      <style>{`
        .logout-btn:hover { color: #EF4444 !important; }
      `}</style>
    </Sider>
  );
};

export default Sidebar;

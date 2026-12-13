import React from 'react';
import { Button, Empty, Typography } from 'antd';
import { CloudUploadOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const EmptyState = ({ 
  title = "Your drive is empty", 
  description = "Drag and drop files here or use the upload button to get started with Stratum Drive.",
  btnText = "Upload Your First File",
  icon = <CloudUploadOutlined />,
  onBtnClick
}) => {
  return (
    <div className="glass-card" style={{ 
      padding: '80px 24px', 
      textAlign: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'white',
      borderRadius: '16px'
    }}>
      <Empty
        image={Empty.PRESENTED_IMAGE_SIMPLE}
        imageStyle={{ height: 80 }}
        description={
          <div style={{ marginTop: '24px' }}>
            <Title level={4} style={{ color: '#0F172A', marginBottom: '8px' }}>{title}</Title>
            <Text type="secondary" style={{ maxWidth: '400px', display: 'inline-block' }}>
              {description}
            </Text>
          </div>
        }
      >
        {onBtnClick && (
          <Button 
            type="primary" 
            icon={icon} 
            size="large"
            style={{ marginTop: '16px', borderRadius: '8px' }}
            onClick={onBtnClick}
          >
            {btnText}
          </Button>
        )}
      </Empty>
    </div>
  );
};

export default EmptyState;

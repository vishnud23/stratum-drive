import React, { useState } from 'react';
import { Modal, List, Button, Typography, Space } from 'antd';
import { FolderFilled, RightOutlined } from '@ant-design/icons';

const { Text } = Typography;

const MoveModal = ({ open, file, folders, onCancel, onMove }) => {
  const [selectedFolder, setSelectedFolder] = useState(null);

  if (!file) return null;

  return (
    <Modal
      title={`Move "${file.name}"`}
      open={open}
      onCancel={onCancel}
      footer={null}
      width={400}
      centered
    >
      <div style={{ marginBottom: '16px' }}>
        <Text type="secondary">Select a destination folder:</Text>
      </div>
      
      <List
        dataSource={folders}
        renderItem={(item) => (
          <List.Item
            onClick={() => setSelectedFolder(item)}
            style={{
              padding: '12px',
              borderRadius: '8px',
              cursor: 'pointer',
              backgroundColor: selectedFolder?.id === item.id ? '#F0F9FF' : 'transparent',
              border: selectedFolder?.id === item.id ? '1px solid #38BDF8' : '1px solid transparent',
              transition: 'all 0.2s',
              marginBottom: '4px'
            }}
          >
            <Space style={{ width: '100%', justifyContent: 'space-between' }}>
              <Space>
                <FolderFilled style={{ color: '#FCD34D', fontSize: '20px' }} />
                <Text strong={selectedFolder?.id === item.id}>{item.name}</Text>
              </Space>
              <RightOutlined style={{ fontSize: '12px', color: '#94A3B8' }} />
            </Space>
          </List.Item>
        )}
      />

      <div style={{ marginTop: '24px', display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
        <Button onClick={onCancel}>Cancel</Button>
        <Button 
          type="primary" 
          disabled={!selectedFolder}
          onClick={() => onMove(file.id, selectedFolder.id)}
        >
          Move Here
        </Button>
      </div>
    </Modal>
  );
};

export default MoveModal;

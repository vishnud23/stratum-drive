import React from 'react';
import { Modal, Typography, Space, Button, Divider } from 'antd';
import { DownloadOutlined, EyeOutlined } from '@ant-design/icons';
import FileIcon from './FileIcon';

const { Text, Title } = Typography;

const PreviewModal = ({ open, file, onCancel, onAction }) => {
  if (!file) return null;

  const isImage = file.type === 'image';
  const isDoc = ['doc', 'pdf'].includes(file.type);

  return (
    <Modal
      title={
        <Space>
          <EyeOutlined style={{ color: '#38BDF8' }} />
          <span>Viewing File: {file.name}</span>
        </Space>
      }
      open={open}
      onCancel={onCancel}
      footer={[
        <Button key="close" onClick={onCancel}>Close</Button>,
        <Button 
          key="download" 
          type="primary" 
          icon={<DownloadOutlined />}
          onClick={() => {
            onAction('download', file);
            onCancel();
          }}
        >
          Download
        </Button>,
      ]}
      width={700}
      centered
      styles={{ body: { padding: '24px' } }}
    >
      <div style={{ 
        background: '#F8FAFC', 
        borderRadius: '12px', 
        padding: '30px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '400px',
        border: '1px solid #E2E8F0',
        marginBottom: '20px',
        overflow: 'hidden'
      }}>
        {isImage ? (
          <div style={{ width: '100%', textAlign: 'center' }}>
            <img 
              src={`https://picsum.photos/seed/${file.id}/600/400`} 
              alt={file.name}
              style={{ maxWidth: '100%', borderRadius: '8px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}
            />
          </div>
        ) : isDoc ? (
          <div style={{ width: '100%', background: 'white', padding: '30px', borderRadius: '4px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
            <Title level={4} style={{ marginBottom: '16px' }}>{file.name}</Title>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ height: '10px', background: '#F1F5F9', width: '90%', borderRadius: '5px' }} />
              <div style={{ height: '10px', background: '#F1F5F9', width: '95%', borderRadius: '5px' }} />
              <div style={{ height: '10px', background: '#F1F5F9', width: '85%', borderRadius: '5px' }} />
              <div style={{ height: '10px', background: '#F1F5F9', width: '92%', borderRadius: '5px' }} />
              <Divider dashed style={{ margin: '15px 0' }} />
              <div style={{ height: '10px', background: '#F1F5F9', width: '75%', borderRadius: '5px' }} />
              <div style={{ height: '10px', background: '#F1F5F9', width: '98%', borderRadius: '5px' }} />
              <div style={{ height: '10px', background: '#F1F5F9', width: '45%', borderRadius: '5px' }} />
            </div>
            <div style={{ marginTop: '30px', textAlign: 'center' }}>
              <Text type="secondary" italic style={{ fontSize: '12px' }}>[ Simulated Preview Content ]</Text>
            </div>
          </div>
        ) : (
          <div style={{ textAlign: 'center' }}>
            <FileIcon type={file.type} size={84} />
            <div style={{ marginTop: '20px' }}>
              <Text type="secondary">Preview not available for this file type.</Text>
            </div>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <Title level={5} style={{ margin: 0 }}>{file.name}</Title>
          <Text type="secondary" style={{ fontSize: '12px' }}>{file.type.toUpperCase()} • {file.size}</Text>
        </div>
        <div style={{ textAlign: 'right' }}>
          <Text type="secondary" style={{ fontSize: '11px', display: 'block' }}>Version: {file.version}</Text>
          <Text type="secondary" style={{ fontSize: '11px', display: 'block' }}>Modified: {file.modified}</Text>
        </div>
      </div>
    </Modal>
  );
};

export default PreviewModal;

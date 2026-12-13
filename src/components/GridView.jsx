import React from 'react';
import { Card, Row, Col, Typography, Space, Tooltip } from 'antd';
import FileIcon from './FileIcon';
import FileContextMenu from './FileContextMenu';

const { Text } = Typography;

const GridView = ({ data, onAction, onFileClick, inTrash }) => {
  return (
    <Row gutter={[20, 20]}>
      {data.map((file) => (
        <Col xs={24} sm={12} md={8} lg={6} xl={4} key={file.id}>
          <Card
            hoverable
            className="glass-card"
            onClick={() => onFileClick(file)}
            style={{ 
              borderRadius: '12px',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              padding: '12px'
            }}
            styles={{ body: { padding: 0, flex: 1, display: 'flex', flexDirection: 'column' } }}
          >
            <div style={{ 
              flex: 1, 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              padding: '24px 0',
              background: '#F8FAFC',
              borderRadius: '8px',
              marginBottom: '12px'
            }}>
              <FileIcon type={file.type} size={48} />
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ flex: 1, overflow: 'hidden' }}>
                <Tooltip title={file.name}>
                  <Text strong style={{ display: 'block' }} ellipsis>
                    {file.name}
                  </Text>
                </Tooltip>
                <Text type="secondary" style={{ fontSize: '12px' }}>
                  {file.type === 'folder' ? 'Folder' : file.size}
                </Text>
              </div>
              <FileContextMenu record={file} onAction={onAction} inTrash={inTrash} />
            </div>
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default GridView;

import React from 'react';
import { Table, Tag, Space } from 'antd';
import FileIcon from './FileIcon';
import FileContextMenu from './FileContextMenu';

const ListView = ({ data, onAction, onFileClick, inTrash }) => {
  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      render: (text, record) => (
        <Space size="middle">
          <FileIcon type={record.type} />
          <span style={{ fontWeight: 500, color: '#0F172A' }}>{text}</span>
          {record.shared && <Tag color="blue" variant="filled" style={{ fontSize: '11px' }}>Shared</Tag>}
        </Space>
      ),
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: 'Version',
      dataIndex: 'version',
      key: 'version',
      render: (version) => (
        version !== '--' ? <Tag style={{ borderRadius: '4px' }}>{version}</Tag> : '--'
      ),
    },
    {
      title: 'Size',
      dataIndex: 'size',
      key: 'size',
    },
    {
      title: 'Last Modified',
      dataIndex: 'modified',
      key: 'modified',
      sorter: (a, b) => new Date(a.modified) - new Date(b.modified),
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 80,
      align: 'center',
      render: (_, record) => <FileContextMenu record={record} onAction={onAction} inTrash={inTrash} />,
    },
  ];

  return (
    <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
      <Table 
        columns={columns} 
        dataSource={data} 
        pagination={false}
        rowKey="id"
        className="custom-table"
        onRow={(record) => ({
          onClick: () => onFileClick(record),
          style: { cursor: 'pointer' }
        })}
      />
    </div>
  );
};

export default ListView;

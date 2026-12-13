import React from 'react';
import { Menu, Dropdown, Button } from 'antd';
import { 
  MoreOutlined,
  EyeOutlined,
  ShareAltOutlined,
  EditOutlined,
  FolderOpenOutlined,
  DeleteOutlined,
  DownloadOutlined
} from '@ant-design/icons';

const FileContextMenu = ({ record, onAction, inTrash }) => {
  const menuItems = inTrash ? [
    { key: 'restore', label: 'Restore', icon: <FolderOpenOutlined /> },
    { key: 'delete-perm', label: 'Delete Permanently', icon: <DeleteOutlined />, danger: true },
  ] : [
    { key: 'preview', label: 'Preview', icon: <EyeOutlined /> },
    { key: 'download', label: 'Download', icon: <DownloadOutlined /> },
    { key: 'share', label: 'Share', icon: <ShareAltOutlined /> },
    { key: 'rename', label: 'Rename', icon: <EditOutlined /> },
    { key: 'move', label: 'Move', icon: <FolderOpenOutlined /> },
    { type: 'divider' },
    { key: 'delete', label: 'Delete', icon: <DeleteOutlined />, danger: true },
  ];

  const handleMenuClick = ({ key, domEvent }) => {
    domEvent.stopPropagation();
    onAction(key, record);
  };

  return (
    <Dropdown menu={{ items: menuItems, onClick: handleMenuClick }} trigger={['click']}>
      <Button type="text" icon={<MoreOutlined />} onClick={(e) => e.stopPropagation()} />
    </Dropdown>
  );
};

export default FileContextMenu;

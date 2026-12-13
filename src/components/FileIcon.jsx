import React from 'react';
import { 
  FilePdfOutlined, 
  FileImageOutlined, 
  FileWordOutlined, 
  FolderFilled,
  FileOutlined
} from '@ant-design/icons';

const FileIcon = ({ type, size = 20, color }) => {
  const styles = { fontSize: size, color: color || '#64748B' };
  
  switch (type) {
    case 'pdf':
      return <FilePdfOutlined style={{ ...styles, color: '#EF4444' }} />;
    case 'image':
      return <FileImageOutlined style={{ ...styles, color: '#10B981' }} />;
    case 'doc':
      return <FileWordOutlined style={{ ...styles, color: '#3B82F6' }} />;
    case 'folder':
      return <FolderFilled style={{ ...styles, color: '#FCD34D' }} />;
    default:
      return <FileOutlined style={styles} />;
  }
};

export default FileIcon;

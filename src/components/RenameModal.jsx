import React, { useState, useEffect } from 'react';
import { Modal, Input } from 'antd';

const RenameModal = ({ open, file, onCancel, onRename }) => {
  const [newName, setNewName] = useState('');

  useEffect(() => {
    if (file) {
      setNewName(file.name);
    }
  }, [file]);

  const handleOk = () => {
    if (newName.trim()) {
      onRename(file.id, newName.trim());
    }
  };

  return (
    <Modal
      title="Rename"
      open={open}
      onOk={handleOk}
      onCancel={onCancel}
      okText="Rename"
      destroyOnClose={true}
    >
      <Input
        value={newName}
        onChange={(e) => setNewName(e.target.value)}
        onPressEnter={handleOk}
        placeholder="Enter new name"
        autoFocus
        style={{ marginTop: '16px' }}
      />
    </Modal>
  );
};

export default RenameModal;

import React, { useState } from 'react';
import { Modal, Upload, message } from 'antd';
import { InboxOutlined } from '@ant-design/icons';

const { Dragger } = Upload;

const UploadModal = ({ open, onCancel, onUpload }) => {
  const [uploading, setUploading] = useState(false);

  const handleCustomRequest = async ({ file, onSuccess, onError }) => {
    try {
      setUploading(true);
      await onUpload(file);
      setUploading(false);
      onSuccess("ok");
      message.success(`${file.name} uploaded successfully`);
    } catch (error) {
      setUploading(false);
      onError(error);
      message.error(`${file.name} failed to upload: ${error.message}`);
    }
  };

  return (
    <Modal
      title="Upload Files"
      open={open}
      onCancel={onCancel}
      footer={null}
      width={600}
      centered
      className="upload-modal"
      destroyOnClose
    >
      <div style={{ padding: '20px 0' }}>
        <Dragger 
          multiple={true}
          customRequest={handleCustomRequest}
          showUploadList={true}
          style={{ background: '#F8FAFC', border: '2px dashed #CBD5E1', borderRadius: '12px' }}
        >
          <p className="ant-upload-drag-icon">
            <InboxOutlined style={{ color: '#38BDF8' }} />
          </p>
          <p className="ant-upload-text" style={{ fontSize: '18px', fontWeight: 600, color: '#0F172A' }}>
            Click or drag file to this area to upload
          </p>
          <p className="ant-upload-hint" style={{ color: '#64748B' }}>
            Support for a single or bulk upload. Strict prohibited from uploading company data or other
            banned files.
          </p>
        </Dragger>
      </div>
    </Modal>
  );
};

export default UploadModal;

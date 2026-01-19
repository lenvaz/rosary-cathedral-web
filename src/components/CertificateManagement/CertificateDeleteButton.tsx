import { DeleteOutlined } from '@ant-design/icons';
import { Button, message, Modal, Tooltip } from 'antd';
import React, { useState } from 'react';

interface CertificateData {
  id: string;
  [key: string]: any;
}

interface CertificateDeleteButtonProps {
  certificate: CertificateData;
  onDelete: (id: string) => Promise<{ success: boolean; error?: string }>;
  onDeleteSuccess?: () => void;
  certificateName?: string; // For display in confirmation message
}

const CertificateDeleteButton: React.FC<CertificateDeleteButtonProps> = ({
  certificate,
  onDelete,
  onDeleteSuccess,
  certificateName,
}) => {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    try {
      const displayName =
        certificateName || certificate.id || 'this certificate';
      await Modal.confirm({
        title: 'Are you sure you want to delete this certificate?',
        content: `This will permanently delete ${displayName} from the system.`,
        okText: 'Yes, Delete',
        okType: 'danger',
        cancelText: 'Cancel',
        onOk: async () => {
          setLoading(true);
          try {
            const result = await onDelete(certificate.id);

            if (result.success) {
              message.success('Certificate deleted successfully');
              if (onDeleteSuccess) {
                onDeleteSuccess();
              }
            } else {
              message.error(result.error || 'Failed to delete certificate');
            }
          } catch (error: any) {
            console.error('Error deleting certificate:', error);
            message.error(error.message || 'Failed to delete certificate');
          } finally {
            setLoading(false);
          }
        },
        onCancel: () => {
          setLoading(false);
        },
      });
    } catch (error) {
      message.error('Failed to delete certificate');
      setLoading(false);
    }
  };

  return (
    <Tooltip title="Delete Certificate" placement="left">
      <Button
        type="link"
        danger
        loading={loading}
        onClick={handleDelete}
        icon={<DeleteOutlined />}
      />
    </Tooltip>
  );
};

export default CertificateDeleteButton;

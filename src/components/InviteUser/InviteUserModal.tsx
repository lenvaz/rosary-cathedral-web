import { Modal } from 'antd';
import React from 'react';
import InviteUserForm from './InviteUserForm';

interface InviteUserModalProps {
  visible: boolean;
  onCancel: () => void;
  onSubmit?: (values: any) => Promise<void>;
}

const InviteUserModal: React.FC<InviteUserModalProps> = ({
  visible,
  onCancel,
  onSubmit,
}) => {
  const handleSubmit = async (values: any) => {
    if (onSubmit) {
      await onSubmit(values);
    }
    onCancel(); // Close modal after successful submission
  };

  return (
    <Modal
      style={{ top: 64 }}
      title="Invite New User"
      open={visible}
      onCancel={onCancel}
      footer={null} // Form handles its own footer
      width={{ xs: 300, sm: 400, md: 600, lg: 800, xl: 1200 }}
      destroyOnHidden
    >
      <InviteUserForm onSubmit={handleSubmit} onCancel={onCancel} />
    </Modal>
  );
};

export default InviteUserModal;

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
      title="Invite New User"
      open={visible}
      onCancel={onCancel}
      footer={null} // Form handles its own footer
      width={600}
      destroyOnHidden
    >
      <InviteUserForm onSubmit={handleSubmit} onCancel={onCancel} />
    </Modal>
  );
};

export default InviteUserModal;

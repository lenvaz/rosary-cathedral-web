import { DeleteOutlined } from '@ant-design/icons';
import { Button, message, Modal, Tooltip } from 'antd';
import { getFunctions, httpsCallable } from 'firebase/functions';
import React, { useState } from 'react';

interface UserData {
  id: string;
  email: string;
  name: string;
}

interface UserDeleteButtonProps {
  user: UserData;
  onDeleteSuccess?: () => void;
}

const UserDeleteButton: React.FC<UserDeleteButtonProps> = ({
  user,
  onDeleteSuccess,
}) => {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    try {
      await Modal.confirm({
        title: 'Are you sure you want to delete this user?',
        content: `This will permanently delete user "${user.name}" (${user.email}) from the system.`,
        okText: 'Yes, Delete',
        okType: 'danger',
        cancelText: 'Cancel',
        onOk: async () => {
          setLoading(true);
          try {
            const functions = getFunctions();
            const deleteUser = httpsCallable(functions, 'deleteUser');

            const result = await deleteUser({ email: user.email });
            const response = result.data as any;

            if (response.success) {
              message.success('User deleted successfully');
              // Call the callback to refresh the parent component
              if (onDeleteSuccess) {
                onDeleteSuccess();
              }
            } else {
              message.error(response.error || 'Failed to delete user');
            }
          } catch (error: any) {
            console.error('Error deleting user:', error);
            message.error(error.message || 'Failed to delete user');
          } finally {
            setLoading(false);
          }
        },
        onCancel: () => {
          setLoading(false);
        },
      });
    } catch (error) {
      message.error('Failed to delete user');
      setLoading(false);
    }
  };

  return (
    <Tooltip title="Delete User" placement="left">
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

export default UserDeleteButton;

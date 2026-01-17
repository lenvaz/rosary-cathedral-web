import { UserRole } from '@/types/enums';
import { Button, Form, Input, message, Select, Space } from 'antd';
import { getFunctions, httpsCallable } from 'firebase/functions';
import React, { useState } from 'react';

interface InviteUserFormProps {
  onSubmit?: (values: any) => Promise<void>;
  onCancel?: () => void;
}

interface InviteUserData {
  email: string;
  role: UserRole;
  phoneNumber?: string;
  name: string;
}

const InviteUserForm: React.FC<InviteUserFormProps> = ({
  onSubmit,
  onCancel,
}) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleInviteUser = async (values: InviteUserData) => {
    setLoading(true);
    try {
      // Call the Firebase Cloud Function
      const functions = getFunctions();
      const inviteUser = httpsCallable(functions, 'inviteUser');

      const result = await inviteUser({
        email: values.email,
        role: values.role,
        phoneNumber: values.phoneNumber,
        name: values.name,
      });

      const response = result.data as any;

      if (response.success) {
        message.success('User invited successfully!');

        // Copy invitation link to clipboard if available
        if (response.data.invitationLink && navigator.clipboard) {
          try {
            await navigator.clipboard.writeText(response.data.invitationLink);
            message.info('Invitation link copied to clipboard');
          } catch (error) {
            console.warn('Failed to copy to clipboard:', error);
          }
        }

        // Reset form
        form.resetFields();

        // Call parent onSubmit if provided
        if (onSubmit) {
          await onSubmit(response.data);
        }
      } else {
        message.error(response.error || 'Failed to invite user');
      }
    } catch (error: any) {
      console.error('Error inviting user:', error);
      message.error(
        error.message || 'Failed to invite user. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleInviteUser}
      size="large"
      style={{ maxWidth: 500 }}
    >
      <Form.Item
        label="Full Name"
        name="name"
        rules={[
          { required: true, message: "Please input the user's name!" },
          { min: 2, message: 'Name must be at least 2 characters!' },
        ]}
      >
        <Input placeholder="Enter full name" />
      </Form.Item>

      <Form.Item
        label="Email"
        name="email"
        rules={[
          { required: true, message: "Please input the user's email!" },
          { type: 'email', message: 'Please enter a valid email!' },
        ]}
      >
        <Input placeholder="Enter email address" />
      </Form.Item>

      <Form.Item
        label="Phone Number (Optional)"
        name="phoneNumber"
        rules={[
          {
            pattern: /^\+?[1-9]\d{1,14}$/,
            message: 'Please enter a valid phone number',
          },
        ]}
      >
        <Input placeholder="Enter phone number (e.g., +1234567890)" />
      </Form.Item>

      <Form.Item
        label="Role"
        name="role"
        initialValue={UserRole.User}
        rules={[{ required: true, message: 'Please select a role!' }]}
      >
        <Select placeholder="Select user role">
          <Select.Option value={UserRole.Viewer}>Viewer</Select.Option>
          <Select.Option value={UserRole.User}>User</Select.Option>
          <Select.Option value={UserRole.Employee}>Employee</Select.Option>
          <Select.Option value={UserRole.Manager}>Manager</Select.Option>
          <Select.Option value={UserRole.Admin}>Admin</Select.Option>
        </Select>
      </Form.Item>

      <Form.Item>
        <Space>
          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            style={{
              backgroundColor: '#3fc68a',
              borderColor: '#3fc68a',
            }}
          >
            Send Invitation
          </Button>
          {onCancel && <Button onClick={onCancel}>Cancel</Button>}
        </Space>
      </Form.Item>
    </Form>
  );
};

export default InviteUserForm;

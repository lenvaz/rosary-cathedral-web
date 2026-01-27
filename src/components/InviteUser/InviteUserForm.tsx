import { UserRole } from '@/types/enums';
import { useIntl } from '@umijs/max';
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
  const intl = useIntl();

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
        message.success(
          intl.formatMessage({ id: 'pages.invite.inviteSuccess' }),
        );

        // Copy invitation link to clipboard if available
        if (response.data.invitationLink && navigator.clipboard) {
          try {
            await navigator.clipboard.writeText(response.data.invitationLink);
            message.info(intl.formatMessage({ id: 'pages.invite.linkCopied' }));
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
        message.error(
          response.error ||
            intl.formatMessage({ id: 'pages.invite.inviteFailed' }),
        );
      }
    } catch (error: any) {
      console.error('Error inviting user:', error);
      message.error(
        error.message ||
          intl.formatMessage({ id: 'pages.invite.inviteFailed' }),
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
        label={intl.formatMessage({ id: 'pages.invite.name' })}
        name="name"
        rules={[
          {
            required: true,
            message: intl.formatMessage({ id: 'pages.invite.nameRequired' }),
          },
          {
            min: 2,
            message: intl.formatMessage({ id: 'pages.invite.nameMinLength' }),
          },
        ]}
      >
        <Input placeholder="Enter full name" />
      </Form.Item>

      <Form.Item
        label={intl.formatMessage({ id: 'pages.invite.email' })}
        name="email"
        rules={[
          {
            required: true,
            message: intl.formatMessage({ id: 'pages.invite.emailRequired' }),
          },
          {
            type: 'email',
            message: intl.formatMessage({ id: 'pages.invite.emailInvalid' }),
          },
        ]}
      >
        <Input placeholder="Enter email address" />
      </Form.Item>

      <Form.Item
        label={intl.formatMessage({ id: 'pages.invite.phone' })}
        name="phoneNumber"
        rules={[
          {
            pattern: /^\+?[1-9]\d{1,14}$/,
            message: intl.formatMessage({ id: 'pages.invite.phoneInvalid' }),
          },
        ]}
      >
        <Input placeholder="Enter phone number (e.g., +1234567890)" />
      </Form.Item>

      <Form.Item
        label={intl.formatMessage({ id: 'pages.invite.role' })}
        name="role"
        initialValue={UserRole.User}
        rules={[
          {
            required: true,
            message: intl.formatMessage({ id: 'pages.invite.roleRequired' }),
          },
        ]}
      >
        <Select placeholder="Select user role">
          <Select.Option value={UserRole.Viewer}>
            {intl.formatMessage({ id: 'roles.viewer' })}
          </Select.Option>
          <Select.Option value={UserRole.User}>
            {intl.formatMessage({ id: 'roles.user' })}
          </Select.Option>
          <Select.Option value={UserRole.Employee}>
            {intl.formatMessage({ id: 'roles.employee' })}
          </Select.Option>
          <Select.Option value={UserRole.Manager}>
            {intl.formatMessage({ id: 'roles.manager' })}
          </Select.Option>
          <Select.Option value={UserRole.Admin}>
            {intl.formatMessage({ id: 'roles.admin' })}
          </Select.Option>
        </Select>
      </Form.Item>

      <Form.Item>
        <Space>
          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            style={{
              backgroundColor: '#1677ff',
              borderColor: '#1677ff',
            }}
          >
            {intl.formatMessage({ id: 'pages.invite.sendInvitation' })}
          </Button>
          {onCancel && (
            <Button onClick={onCancel}>
              {intl.formatMessage({ id: 'pages.invite.cancel' })}
            </Button>
          )}
        </Space>
      </Form.Item>
    </Form>
  );
};

export default InviteUserForm;

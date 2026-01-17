import { UserRole } from '@/types/enums';
import { Form, Input, Select } from 'antd';
import React, { useEffect } from 'react';

interface UserFormProps {
  onSubmit?: (values: any) => Promise<void>;
  initialValues?: any;
  mode?: 'create' | 'update' | 'view';
  formRef?: React.RefObject<any>;
}

const UserForm: React.FC<UserFormProps> = ({
  onSubmit,
  initialValues,
  mode = 'create',
  formRef,
}) => {
  const [form] = Form.useForm();
  const isViewMode = mode === 'view';

  useEffect(() => {
    if (initialValues) {
      form.setFieldsValue(initialValues);
    }
  }, [initialValues, form]);

  // Assign form reference if provided
  useEffect(() => {
    if (formRef && formRef.current !== form) {
      (formRef as any).current = form;
    }
  }, [form, formRef]);

  const handleFinish = async (values: any) => {
    if (onSubmit && !isViewMode) {
      await onSubmit(values);
    }
  };

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleFinish}
      initialValues={initialValues}
      size="large"
    >
      <Form.Item
        label="Full Name"
        name="name"
        rules={[
          { required: true, message: "Please input the user's name!" },
          { min: 2, message: 'Name must be at least 2 characters!' },
        ]}
      >
        <Input placeholder="Enter full name" disabled={isViewMode} />
      </Form.Item>

      <Form.Item
        label="Email"
        name="email"
        rules={[
          { required: true, message: "Please input the user's email!" },
          { type: 'email', message: 'Please enter a valid email!' },
        ]}
      >
        <Input
          placeholder="Enter email address"
          disabled={isViewMode || mode === 'update'} // Email can't be changed in update mode
        />
      </Form.Item>

      <Form.Item
        label="Phone Number"
        name="phoneNumber"
        rules={[
          {
            pattern: /^\+?[1-9]\d{1,14}$/,
            message: 'Please enter a valid phone number',
          },
        ]}
      >
        <Input
          placeholder="Enter phone number (e.g., +1234567890)"
          disabled={isViewMode}
        />
      </Form.Item>

      <Form.Item
        label="Role"
        name="role"
        rules={[{ required: true, message: 'Please select a role!' }]}
      >
        <Select placeholder="Select user role" disabled={isViewMode}>
          <Select.Option value={UserRole.Viewer}>Viewer</Select.Option>
          <Select.Option value={UserRole.User}>User</Select.Option>
          <Select.Option value={UserRole.Employee}>Employee</Select.Option>
          <Select.Option value={UserRole.Manager}>Manager</Select.Option>
          <Select.Option value={UserRole.Admin}>Admin</Select.Option>
        </Select>
      </Form.Item>

      {isViewMode && (
        <>
          <Form.Item label="Status" name="status">
            <Input
              value={initialValues?.status ? 'Active' : 'Inactive'}
              disabled
            />
          </Form.Item>

          <Form.Item label="Created At" name="createdAt">
            <Input
              value={
                initialValues?.createdAt?.toDate?.()
                  ? initialValues.createdAt.toDate().toLocaleString()
                  : initialValues?.createdAt instanceof Date
                  ? initialValues.createdAt.toLocaleString()
                  : initialValues?.createdAt || '-'
              }
              disabled
            />
          </Form.Item>

          {initialValues?.invitedBy && (
            <Form.Item label="Invited By" name="invitedBy">
              <Input value={initialValues.invitedBy} disabled />
            </Form.Item>
          )}
        </>
      )}
    </Form>
  );
};

export default UserForm;

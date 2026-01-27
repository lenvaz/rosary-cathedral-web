import { UserRole } from '@/types/enums';
import { useIntl } from '@umijs/max';
import { Col, Form, Input, Row, Select } from 'antd';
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
  const intl = useIntl();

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
      <Row gutter={16}>
        <Col xs={24} lg={8} md={8} xl={6}>
          <Form.Item
            label={intl.formatMessage({ id: 'pages.users.name' })}
            name="name"
            rules={[
              {
                required: true,
                message: intl.formatMessage({
                  id: 'pages.invite.nameRequired',
                }),
              },
              {
                min: 2,
                message: intl.formatMessage({
                  id: 'pages.invite.nameMinLength',
                }),
              },
            ]}
          >
            <Input placeholder="Enter full name" disabled={isViewMode} />
          </Form.Item>
        </Col>
        <Col xs={24} lg={8} md={8} xl={6}>
          <Form.Item
            label={intl.formatMessage({ id: 'pages.users.email' })}
            name="email"
            rules={[
              {
                required: true,
                message: intl.formatMessage({
                  id: 'pages.invite.emailRequired',
                }),
              },
              {
                type: 'email',
                message: intl.formatMessage({
                  id: 'pages.invite.emailInvalid',
                }),
              },
            ]}
          >
            <Input
              placeholder="Enter email address"
              disabled={isViewMode || mode === 'update'} // Email can't be changed in update mode
            />
          </Form.Item>
        </Col>
        <Col xs={24} lg={8} md={8} xl={6}>
          <Form.Item
            label={intl.formatMessage({ id: 'pages.users.phone' })}
            name="phoneNumber"
            rules={[
              {
                pattern: /^\+?[1-9]\d{1,14}$/,
                message: intl.formatMessage({
                  id: 'pages.invite.phoneInvalid',
                }),
              },
            ]}
          >
            <Input
              placeholder="Enter phone number (e.g., +1234567890)"
              disabled={isViewMode}
            />
          </Form.Item>
        </Col>
        <Col xs={24} lg={8} md={8} xl={6}>
          <Form.Item
            label={intl.formatMessage({ id: 'pages.users.role' })}
            name="role"
            rules={[
              {
                required: true,
                message: intl.formatMessage({
                  id: 'pages.invite.roleRequired',
                }),
              },
            ]}
          >
            <Select placeholder="Select user role" disabled={isViewMode}>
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
        </Col>
      </Row>

      {isViewMode && (
        <>
          <Row gutter={16}>
            <Col xs={24} lg={8} md={8} xl={6}>
              <Form.Item
                label={intl.formatMessage({ id: 'pages.users.status' })}
                name="status"
              >
                <Input
                  value={
                    initialValues?.status
                      ? intl.formatMessage({ id: 'pages.users.active' })
                      : intl.formatMessage({ id: 'pages.users.inactive' })
                  }
                  disabled
                />
              </Form.Item>
            </Col>
            <Col xs={24} lg={8} md={8} xl={6}>
              <Form.Item
                label={intl.formatMessage({ id: 'common.createdAt' })}
                name="createdAt"
              >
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
            </Col>
            <Col xs={24} lg={8} md={8} xl={6}>
              {initialValues?.invitedBy && (
                <Form.Item
                  label={intl.formatMessage({ id: 'pages.users.invitedBy' })}
                  name="invitedBy"
                >
                  <Input value={initialValues.invitedBy} disabled />
                </Form.Item>
              )}
            </Col>
          </Row>
        </>
      )}
    </Form>
  );
};

export default UserForm;

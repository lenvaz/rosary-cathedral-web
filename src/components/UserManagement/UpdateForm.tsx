import { Button, Modal } from 'antd';
import React, { useRef } from 'react';
import UserForm from './UserForm';

export type FormValueType = {
  id?: string;
  email?: string;
  phoneNumber?: string;
  name?: string;
  role?: string;
  status?: boolean;
  invitedBy?: string;
  createdAt?: any;
  invitationLink?: string;
};

export interface UpdateFormProps {
  onCancel: (flag?: boolean, formVals?: FormValueType) => void;
  onSubmit: (values: FormValueType) => Promise<void>;
  visible: boolean;
  values: Partial<FormValueType>;
  mode?: 'update' | 'view';
}

const UpdateForm: React.FC<UpdateFormProps> = (props) => {
  const mode = props.mode || 'update';
  const formRef = useRef<any>();
  const initialValues = {
    ...props.values,
  };

  const handleFinish = async (values: any) => {
    if (mode !== 'view') {
      await props.onSubmit({
        email: values.email,
        role: values.role,
        phoneNumber: values.phoneNumber,
        name: values.name,
        id: props.values.id,
      });
    }
  };

  const handleSubmit = async () => {
    try {
      const values = await formRef.current?.validateFields();
      if (values) {
        await handleFinish(values);
      }
    } catch (error) {
      console.error('Form validation failed:', error);
    }
  };

  const getFooter = () => {
    if (mode === 'view') {
      return [
        <Button key="close" onClick={() => props.onCancel()}>
          Close
        </Button>,
      ];
    }

    return [
      <Button key="cancel" onClick={() => props.onCancel()}>
        Cancel
      </Button>,
      <Button key="submit" type="primary" onClick={handleSubmit}>
        Update
      </Button>,
    ];
  };

  return (
    <Modal
      style={{ top: 64 }}
      width={{ xs: 300, sm: 400, md: 600, lg: 800, xl: 1200 }}
      destroyOnHidden
      title={mode === 'view' ? 'View User Details' : 'Edit User'}
      open={props.visible}
      footer={getFooter()}
      onCancel={() => props.onCancel()}
    >
      <UserForm
        onSubmit={handleFinish}
        initialValues={initialValues}
        mode={mode}
        formRef={formRef}
      />
    </Modal>
  );
};

export default UpdateForm;

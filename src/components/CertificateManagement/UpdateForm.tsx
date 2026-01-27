import { Button, Modal } from 'antd';
import React, { useRef } from 'react';

export type FormValueType = {
  id?: string;
  [key: string]: any;
};

export interface UpdateFormProps {
  onCancel: (flag?: boolean, formVals?: FormValueType) => void;
  onSubmit: (values: FormValueType) => Promise<void>;
  visible: boolean;
  values: Partial<FormValueType>;
  mode?: 'update' | 'view';
  formComponent: React.ComponentType<any>;
  title?: string;
  width?: number;
}

const UpdateForm: React.FC<UpdateFormProps> = (props) => {
  const mode = props.mode || 'update';
  const formRef = useRef<any>();
  const FormComponent = props.formComponent;
  const initialValues = {
    ...props.values,
  };

  const handleFinish = async (values: any) => {
    if (mode !== 'view') {
      await props.onSubmit({
        ...values,
        id: props.values.id,
      });
    }
  };

  const handleSubmit = async () => {
    try {
      const values = await formRef.current?.validateFields();
      console.log('values', values);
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
      width={props.width || { xs: 300, sm: 400, md: 600, lg: 800, xl: 1200 }}
      destroyOnHidden
      title={props.title || (mode === 'view' ? 'View Details' : 'Edit')}
      open={props.visible}
      footer={getFooter()}
      onCancel={() => props.onCancel()}
      style={{ top: 64 }}
    >
      <FormComponent
        onSubmit={handleFinish}
        initialValues={initialValues}
        mode={mode}
        formRef={formRef}
      />
    </Modal>
  );
};

export default UpdateForm;

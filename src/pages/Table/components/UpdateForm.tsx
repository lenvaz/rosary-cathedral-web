import {
  ProFormDateTimePicker,
  ProFormRadio,
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
  StepsForm,
} from '@ant-design/pro-components';
import { useIntl } from '@umijs/max';
import { Modal } from 'antd';
import React from 'react';

export interface FormValueType extends Partial<API.UserInfo> {
  target?: string;
  template?: string;
  type?: string;
  time?: string;
  frequency?: string;
}

export interface UpdateFormProps {
  onCancel: (flag?: boolean, formVals?: FormValueType) => void;
  onSubmit: (values: FormValueType) => Promise<void>;
  updateModalVisible: boolean;
  values: Partial<API.UserInfo>;
}

const UpdateForm: React.FC<UpdateFormProps> = (props) => {
  const intl = useIntl();

  return (
    <StepsForm
      stepsProps={{
        size: 'small',
      }}
      stepsFormRender={(dom, submitter) => {
        return (
          <Modal
            style={{ top: 64 }}
            width={{ xs: 300, sm: 400, md: 600, lg: 800, xl: 1200 }}
            styles={{ body: { padding: '32px 40px 48px' } }}
            destroyOnHidden
            title={intl.formatMessage({ id: 'pages.table.updateForm.title' })}
            open={props.updateModalVisible}
            footer={submitter}
            onCancel={() => props.onCancel()}
          >
            {dom}
          </Modal>
        );
      }}
      onFinish={props.onSubmit}
    >
      <StepsForm.StepForm
        initialValues={{
          name: props.values.name,
          nickName: props.values.nickName,
        }}
        title={intl.formatMessage({
          id: 'pages.table.updateForm.basicInformation',
        })}
      >
        <ProFormText
          width="md"
          name="name"
          label={intl.formatMessage({ id: 'pages.table.updateForm.ruleName' })}
          rules={[
            {
              required: true,
              message: intl.formatMessage({
                id: 'pages.table.updateForm.ruleNameRequired',
              }),
            },
          ]}
        />
        <ProFormTextArea
          name="desc"
          width="md"
          label={intl.formatMessage({
            id: 'pages.table.updateForm.ruleDescription',
          })}
          placeholder={intl.formatMessage({
            id: 'pages.table.updateForm.ruleDescriptionPlaceholder',
          })}
          rules={[
            {
              required: true,
              message: intl.formatMessage({
                id: 'pages.table.updateForm.ruleDescriptionRequired',
              }),
              min: 5,
            },
          ]}
        />
      </StepsForm.StepForm>
      <StepsForm.StepForm
        initialValues={{
          target: '0',
          template: '0',
        }}
        title={intl.formatMessage({
          id: 'pages.table.updateForm.configureRuleProperties',
        })}
      >
        <ProFormSelect
          width="md"
          name="target"
          label={intl.formatMessage({
            id: 'pages.table.updateForm.monitorObject',
          })}
          valueEnum={{
            0: intl.formatMessage({ id: 'pages.table.updateForm.tableOne' }),
            1: intl.formatMessage({ id: 'pages.table.updateForm.tableTwo' }),
          }}
        />
        <ProFormSelect
          width="md"
          name="template"
          label={intl.formatMessage({
            id: 'pages.table.updateForm.ruleTemplate',
          })}
          valueEnum={{
            0: intl.formatMessage({
              id: 'pages.table.updateForm.ruleTemplateOne',
            }),
            1: intl.formatMessage({
              id: 'pages.table.updateForm.ruleTemplateTwo',
            }),
          }}
        />
        <ProFormRadio.Group
          name="type"
          width="md"
          label={intl.formatMessage({ id: 'pages.table.updateForm.ruleType' })}
          options={[
            {
              value: '0',
              label: intl.formatMessage({
                id: 'pages.table.updateForm.strong',
              }),
            },
            {
              value: '1',
              label: intl.formatMessage({ id: 'pages.table.updateForm.weak' }),
            },
          ]}
        />
      </StepsForm.StepForm>
      <StepsForm.StepForm
        initialValues={{
          type: '1',
          frequency: 'month',
        }}
        title={intl.formatMessage({
          id: 'pages.table.updateForm.setScheduleCycle',
        })}
      >
        <ProFormDateTimePicker
          name="time"
          label={intl.formatMessage({ id: 'pages.table.updateForm.startTime' })}
          rules={[
            {
              required: true,
              message: intl.formatMessage({
                id: 'pages.table.updateForm.startTimeRequired',
              }),
            },
          ]}
        />
        <ProFormSelect
          name="frequency"
          label={intl.formatMessage({ id: 'pages.table.updateForm.frequency' })}
          width="xs"
          valueEnum={{
            month: intl.formatMessage({ id: 'pages.table.updateForm.month' }),
            week: intl.formatMessage({ id: 'pages.table.updateForm.week' }),
          }}
        />
      </StepsForm.StepForm>
    </StepsForm>
  );
};

export default UpdateForm;

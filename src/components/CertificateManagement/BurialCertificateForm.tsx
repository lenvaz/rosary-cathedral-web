import { BurialCertificate } from '@/types/certificate';
import { useIntl } from '@umijs/max';
import { Col, Form, Input, InputNumber, Row } from 'antd';
import React, { useEffect } from 'react';
import DatePickerFormItem from './DatePickerFormItem';

interface BurialCertificateFormProps {
  onSubmit?: (values: any) => Promise<void>;
  initialValues?: Partial<BurialCertificate>;
  mode?: 'create' | 'update' | 'view';
  formRef?: React.RefObject<any>;
}

const BurialCertificateForm: React.FC<BurialCertificateFormProps> = ({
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
      // No need to convert dates - they are already stored as strings
      form.setFieldsValue(initialValues);
    }
  }, [initialValues, form]);

  useEffect(() => {
    if (formRef && formRef.current !== form) {
      (formRef as any).current = form;
    }
  }, [form, formRef]);

  const handleFinish = async (values: any) => {
    if (onSubmit && !isViewMode) {
      // Dates are already strings thanks to getValueFromEvent
      const processedValues = { ...values };
      // Generate _lower fields for search
      if (
        processedValues.registerNumber &&
        typeof processedValues.registerNumber === 'string'
      ) {
        processedValues.registerNumber_lower =
          processedValues.registerNumber.toLowerCase();
      }
      if (processedValues.name && typeof processedValues.name === 'string') {
        processedValues.name_lower = processedValues.name.toLowerCase();
      }
      if (
        processedValues.surname &&
        typeof processedValues.surname === 'string'
      ) {
        processedValues.surname_lower = processedValues.surname.toLowerCase();
      }
      if (
        processedValues.profession &&
        typeof processedValues.profession === 'string'
      ) {
        processedValues.profession_lower =
          processedValues.profession.toLowerCase();
      }
      if (
        processedValues.relationship &&
        typeof processedValues.relationship === 'string'
      ) {
        processedValues.relationship_lower =
          processedValues.relationship.toLowerCase();
      }
      if (
        processedValues.domicile &&
        typeof processedValues.domicile === 'string'
      ) {
        processedValues.domicile_lower = processedValues.domicile.toLowerCase();
      }
      if (
        processedValues.causeOfDeath &&
        typeof processedValues.causeOfDeath === 'string'
      ) {
        processedValues.causeOfDeath_lower =
          processedValues.causeOfDeath.toLowerCase();
      }
      if (
        processedValues.placeOfBurial &&
        typeof processedValues.placeOfBurial === 'string'
      ) {
        processedValues.placeOfBurial_lower =
          processedValues.placeOfBurial.toLowerCase();
      }
      if (
        processedValues.minister &&
        typeof processedValues.minister === 'string'
      ) {
        processedValues.minister_lower = processedValues.minister.toLowerCase();
      }
      if (
        processedValues.remarks &&
        typeof processedValues.remarks === 'string'
      ) {
        processedValues.remarks_lower = processedValues.remarks.toLowerCase();
      }
      await onSubmit(processedValues);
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
            label={intl.formatMessage({ id: 'certificate.burial.burialYear' })}
            name="burialYear"
            rules={[
              {
                required: true,
                message: intl.formatMessage({ id: 'errors.required' }),
              },
            ]}
          >
            <InputNumber
              style={{ width: '100%' }}
              placeholder="Enter burial year"
              disabled={isViewMode}
              min={1900}
              max={2100}
            />
          </Form.Item>
        </Col>
        <Col xs={24} lg={8} md={8} xl={6}>
          <Form.Item
            label={intl.formatMessage({
              id: 'certificate.burial.registerNumber',
            })}
            name="registerNumber"
            rules={[
              {
                required: true,
                message: intl.formatMessage({ id: 'errors.required' }),
              },
            ]}
          >
            <Input placeholder="Enter register number" disabled={isViewMode} />
          </Form.Item>
        </Col>
        <Col xs={24} lg={8} md={8} xl={6}>
          <DatePickerFormItem
            label={intl.formatMessage({
              id: 'certificate.burial.dateOfBurial',
            })}
            name="dateOfBurial"
            rules={[
              {
                required: true,
                message: intl.formatMessage({ id: 'errors.required' }),
              },
            ]}
            disabled={isViewMode}
          />
        </Col>
        <Col xs={24} lg={8} md={8} xl={6}>
          <DatePickerFormItem
            label={intl.formatMessage({ id: 'certificate.burial.dateOfDeath' })}
            name="dateOfDeath"
            rules={[
              {
                required: true,
                message: intl.formatMessage({ id: 'errors.required' }),
              },
            ]}
            disabled={isViewMode}
          />
        </Col>
      </Row>

      <Row gutter={16}>
        <Col xs={24} lg={8} md={8} xl={6}>
          <Form.Item
            label={intl.formatMessage({ id: 'certificate.burial.name' })}
            name="name"
            rules={[
              {
                required: true,
                message: intl.formatMessage({ id: 'errors.required' }),
              },
            ]}
          >
            <Input placeholder="Enter name" disabled={isViewMode} />
          </Form.Item>
        </Col>
        <Col xs={24} lg={8} md={8} xl={6}>
          <Form.Item
            label={intl.formatMessage({ id: 'certificate.burial.surname' })}
            name="surname"
            rules={[
              {
                required: true,
                message: intl.formatMessage({ id: 'errors.required' }),
              },
            ]}
          >
            <Input placeholder="Enter surname" disabled={isViewMode} />
          </Form.Item>
        </Col>
        <Col xs={24} lg={8} md={8} xl={6}>
          <Form.Item
            label={intl.formatMessage({ id: 'certificate.burial.age' })}
            name="age"
            rules={[
              {
                required: true,
                message: intl.formatMessage({ id: 'errors.required' }),
              },
            ]}
          >
            <InputNumber
              style={{ width: '100%' }}
              placeholder="Enter age"
              disabled={isViewMode}
              min={0}
              max={150}
            />
          </Form.Item>
        </Col>
        <Col xs={24} lg={8} md={8} xl={6}>
          <Form.Item
            label={intl.formatMessage({ id: 'certificate.burial.profession' })}
            name="profession"
          >
            <Input placeholder="Enter profession" disabled={isViewMode} />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col xs={24} lg={8} md={8} xl={6}>
          <Form.Item
            label={intl.formatMessage({
              id: 'certificate.burial.relationship',
            })}
            name="relationship"
          >
            <Input
              placeholder="Enter relationship to family member"
              disabled={isViewMode}
            />
          </Form.Item>
        </Col>
        <Col xs={24} lg={8} md={8} xl={6}>
          <Form.Item
            label={intl.formatMessage({ id: 'certificate.burial.domicile' })}
            name="domicile"
            rules={[
              {
                required: true,
                message: intl.formatMessage({ id: 'errors.required' }),
              },
            ]}
          >
            <Input placeholder="Enter domicile" disabled={isViewMode} />
          </Form.Item>
        </Col>
        <Col xs={24} lg={8} md={8} xl={6}>
          <Form.Item
            label={intl.formatMessage({
              id: 'certificate.burial.causeOfDeath',
            })}
            name="causeOfDeath"
          >
            <Input placeholder="Enter cause of death" disabled={isViewMode} />
          </Form.Item>
        </Col>
        <Col xs={24} lg={8} md={8} xl={6}>
          <Form.Item
            label={intl.formatMessage({
              id: 'certificate.burial.placeOfBurial',
            })}
            name="placeOfBurial"
            rules={[
              {
                required: true,
                message: intl.formatMessage({ id: 'errors.required' }),
              },
            ]}
          >
            <Input placeholder="Enter place of burial" disabled={isViewMode} />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col xs={24} lg={12} md={8} xl={6}>
          <Form.Item
            label={intl.formatMessage({ id: 'certificate.burial.minister' })}
            name="minister"
            rules={[
              {
                required: true,
                message: intl.formatMessage({ id: 'errors.required' }),
              },
            ]}
          >
            <Input placeholder="Enter minister name" disabled={isViewMode} />
          </Form.Item>
        </Col>
        <Col xs={24} lg={12} md={8} xl={6}>
          <DatePickerFormItem
            label={intl.formatMessage({ id: 'certificate.burial.extractDate' })}
            name="extractDate"
            disabled={isViewMode}
          />
        </Col>
      </Row>

      <Row gutter={16}>
        <Col xs={24} lg={8} md={8} xl={12}>
          <Form.Item
            label={intl.formatMessage({ id: 'certificate.burial.remarks' })}
            name="remarks"
          >
            <Input.TextArea
              rows={3}
              placeholder="Enter remarks"
              disabled={isViewMode}
            />
          </Form.Item>
        </Col>
      </Row>
    </Form>
  );
};

export default BurialCertificateForm;

import { BaptismCertificate } from '@/types/certificate';
import { useIntl } from '@umijs/max';
import { Col, Form, Input, InputNumber, Row } from 'antd';
import React, { useEffect } from 'react';
import DatePickerFormItem from './DatePickerFormItem';

interface BaptismCertificateFormProps {
  onSubmit?: (values: any) => Promise<void>;
  initialValues?: Partial<BaptismCertificate>;
  mode?: 'create' | 'update' | 'view';
  formRef?: React.RefObject<any>;
}

const BaptismCertificateForm: React.FC<BaptismCertificateFormProps> = ({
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
      // Dates are already strings thanks to DatePickerFormItem
      const processedValues = { ...values };
      // Generate _lower fields
      const textFields = [
        'name',
        'surname',
        'fathersName',
        'mothersName',
        'fathersResidence',
        'hisProfession',
        'nationality',
        'godfathersName',
        'godfathersResidence',
        'godmothersName',
        'godmothersResidence',
        'placeOfBaptism',
        'ministerOfBaptism',
        'remarks',
      ];
      textFields.forEach((field) => {
        if (
          processedValues[field] &&
          typeof processedValues[field] === 'string'
        ) {
          processedValues[`${field}_lower`] =
            processedValues[field].toLowerCase();
        }
      });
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
            label={intl.formatMessage({ id: 'certificate.baptism.baptismNo' })}
            name="baptismNo"
            rules={[
              {
                required: true,
                message: intl.formatMessage({ id: 'errors.required' }),
              },
            ]}
          >
            <InputNumber
              style={{ width: '100%' }}
              placeholder="Enter baptism number"
              disabled={isViewMode}
              min={1}
            />
          </Form.Item>
        </Col>
        <Col xs={24} lg={8} md={8} xl={6}>
          <Form.Item
            label={intl.formatMessage({
              id: 'certificate.baptism.baptismYear',
            })}
            name="baptismYear"
            rules={[
              {
                required: true,
                message: intl.formatMessage({ id: 'errors.required' }),
              },
            ]}
          >
            <InputNumber
              style={{ width: '100%' }}
              placeholder="Enter baptism year"
              disabled={isViewMode}
              min={1900}
              max={2100}
            />
          </Form.Item>
        </Col>
        <Col xs={24} lg={8} md={8} xl={6}>
          <DatePickerFormItem
            label={intl.formatMessage({
              id: 'certificate.baptism.dateOfBaptism',
            })}
            name="dateOfBaptism"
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
            label={intl.formatMessage({
              id: 'certificate.baptism.dateOfBirth',
            })}
            name="dateOfBirth"
            disabled={isViewMode}
          />
        </Col>
      </Row>

      <Row gutter={16}>
        <Col xs={24} lg={8} md={8} xl={6}>
          <Form.Item
            label={intl.formatMessage({ id: 'certificate.baptism.name' })}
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
            label={intl.formatMessage({ id: 'certificate.baptism.surname' })}
            name="surname"
          >
            <Input placeholder="Enter surname" disabled={isViewMode} />
          </Form.Item>
        </Col>
        <Col xs={24} lg={8} md={8} xl={6}>
          <Form.Item
            label={intl.formatMessage({
              id: 'certificate.baptism.fathersName',
            })}
            name="fathersName"
          >
            <Input placeholder="Enter father's name" disabled={isViewMode} />
          </Form.Item>
        </Col>
        <Col xs={24} lg={8} md={8} xl={6}>
          <Form.Item
            label={intl.formatMessage({
              id: 'certificate.baptism.mothersName',
            })}
            name="mothersName"
          >
            <Input placeholder="Enter mother's name" disabled={isViewMode} />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col xs={24} lg={8} md={8} xl={6}>
          <Form.Item
            label={intl.formatMessage({
              id: 'certificate.baptism.fathersResidence',
            })}
            name="fathersResidence"
          >
            <Input
              placeholder="Enter father's residence"
              disabled={isViewMode}
            />
          </Form.Item>
        </Col>
        <Col xs={24} lg={8} md={8} xl={6}>
          <Form.Item
            label={intl.formatMessage({
              id: 'certificate.baptism.hisProfession',
            })}
            name="hisProfession"
          >
            <Input placeholder="Enter profession" disabled={isViewMode} />
          </Form.Item>
        </Col>
        <Col xs={24} lg={8} md={8} xl={6}>
          <Form.Item
            label={intl.formatMessage({
              id: 'certificate.baptism.nationality',
            })}
            name="nationality"
          >
            <Input placeholder="Enter nationality" disabled={isViewMode} />
          </Form.Item>
        </Col>
        <Col xs={24} lg={8} md={8} xl={6}>
          <Form.Item
            label={intl.formatMessage({
              id: 'certificate.baptism.placeOfBaptism',
            })}
            name="placeOfBaptism"
          >
            <Input placeholder="Enter place of baptism" disabled={isViewMode} />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col xs={24} lg={8} md={8} xl={6}>
          <Form.Item
            label={intl.formatMessage({
              id: 'certificate.baptism.godfathersName',
            })}
            name="godfathersName"
          >
            <Input placeholder="Enter godfather's name" disabled={isViewMode} />
          </Form.Item>
        </Col>
        <Col xs={24} lg={8} md={8} xl={6}>
          <Form.Item
            label={intl.formatMessage({
              id: 'certificate.baptism.hisResidence',
            })}
            name="godfathersResidence"
          >
            <Input
              placeholder="Enter godfather's residence"
              disabled={isViewMode}
            />
          </Form.Item>
        </Col>
        <Col xs={24} lg={8} md={8} xl={6}>
          <Form.Item
            label={intl.formatMessage({
              id: 'certificate.baptism.godmothersName',
            })}
            name="godmothersName"
          >
            <Input placeholder="Enter godmother's name" disabled={isViewMode} />
          </Form.Item>
        </Col>
        <Col xs={24} lg={8} md={8} xl={6}>
          <Form.Item
            label={intl.formatMessage({
              id: 'certificate.baptism.herResidence',
            })}
            name="godmothersResidence"
          >
            <Input
              placeholder="Enter godmother's residence"
              disabled={isViewMode}
            />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col xs={24} lg={8} md={8} xl={6}>
          <Form.Item
            label={intl.formatMessage({
              id: 'certificate.baptism.ministerOfBaptism',
            })}
            name="ministerOfBaptism"
          >
            <Input
              placeholder="Enter minister of baptism"
              disabled={isViewMode}
            />
          </Form.Item>
        </Col>
        <Col xs={24} lg={8} md={8} xl={6}>
          <DatePickerFormItem
            label={intl.formatMessage({
              id: 'certificate.baptism.dateOfConfirmation',
            })}
            name="dateOfConfirmation"
            disabled={isViewMode}
          />
        </Col>
        <Col xs={24} lg={8} md={8} xl={6}>
          <DatePickerFormItem
            label={intl.formatMessage({
              id: 'certificate.baptism.dateOfMarriage',
            })}
            name="dateOfMarriage"
            disabled={isViewMode}
          />
        </Col>
        <Col xs={24} lg={8} md={8} xl={6}>
          <DatePickerFormItem
            label={intl.formatMessage({
              id: 'certificate.baptism.extractAuthenticityDate',
            })}
            name="extractAuthenticityDate"
            disabled={isViewMode}
          />
        </Col>
      </Row>

      <Row gutter={16}>
        <Col xs={24} lg={8} md={8} xl={12}>
          <Form.Item
            label={intl.formatMessage({ id: 'certificate.baptism.remarks' })}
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

export default BaptismCertificateForm;

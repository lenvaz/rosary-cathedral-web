import { MarriageCertificate } from '@/types/certificate';
import { useIntl } from '@umijs/max';
import { Col, Form, Input, InputNumber, Row, Select } from 'antd';
import React, { useEffect } from 'react';
import DatePickerFormItem from './DatePickerFormItem';

interface MarriageCertificateFormProps {
  onSubmit?: (values: any) => Promise<void>;
  initialValues?: Partial<MarriageCertificate>;
  mode?: 'create' | 'update' | 'view';
  formRef?: React.RefObject<any>;
}

const MarriageCertificateForm: React.FC<MarriageCertificateFormProps> = ({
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
        'registrationNumber',
        'bridegroomName',
        'bridegroomSurname',
        'bridegroomFatherName',
        'bridegroomMotherName',
        'bridegroomDomicile',
        'bridegroomProfession',
        'brideName',
        'brideSurname',
        'brideFatherName',
        'brideMotherName',
        'brideDomicile',
        'widowWhose',
        'firstWitnessName',
        'firstWitnessSurname',
        'firstWitnessDomicile',
        'secondWitnessName',
        'secondWitnessSurname',
        'secondWitnessDomicile',
        'ministerName',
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
            label={intl.formatMessage({
              id: 'certificate.marriage.yearOfMarriageRegistration',
            })}
            name="yearOfMarriageRegistration"
            rules={[
              {
                required: true,
                message: intl.formatMessage({ id: 'errors.required' }),
              },
            ]}
          >
            <InputNumber
              style={{ width: '100%' }}
              placeholder="Enter year"
              disabled={isViewMode}
              min={1900}
              max={2100}
            />
          </Form.Item>
        </Col>
        <Col xs={24} lg={8} md={8} xl={6}>
          <Form.Item
            label={intl.formatMessage({
              id: 'certificate.marriage.registrationNumber',
            })}
            name="registrationNumber"
            rules={[
              {
                required: true,
                message: intl.formatMessage({ id: 'errors.required' }),
              },
            ]}
          >
            <Input
              placeholder="Enter registration number"
              disabled={isViewMode}
            />
          </Form.Item>
        </Col>
        <Col xs={24} lg={8} md={8} xl={6}>
          <DatePickerFormItem
            label={intl.formatMessage({
              id: 'certificate.marriage.dateOfMarriage',
            })}
            name="dateOfMarriages"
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

      <div
        style={{
          borderTop: '1px solid #f0f0f0',
          paddingTop: 16,
          marginTop: 16,
        }}
      >
        <h3>
          {intl.formatMessage({ id: 'certificate.marriage.bridegroomDetails' })}
        </h3>
        <Row gutter={16}>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({ id: 'certificate.marriage.name' })}
              name="bridegroomName"
              rules={[
                {
                  required: true,
                  message: intl.formatMessage({ id: 'errors.required' }),
                },
              ]}
            >
              <Input
                placeholder="Enter bridegroom name"
                disabled={isViewMode}
              />
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({ id: 'certificate.marriage.surname' })}
              name="bridegroomSurname"
              rules={[
                {
                  required: true,
                  message: intl.formatMessage({ id: 'errors.required' }),
                },
              ]}
            >
              <Input
                placeholder="Enter bridegroom surname"
                disabled={isViewMode}
              />
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({
                id: 'certificate.marriage.fathersName',
              })}
              name="bridegroomFatherName"
              rules={[
                {
                  required: true,
                  message: intl.formatMessage({ id: 'errors.required' }),
                },
              ]}
            >
              <Input placeholder="Enter father's name" disabled={isViewMode} />
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({
                id: 'certificate.marriage.mothersName',
              })}
              name="bridegroomMotherName"
              rules={[
                {
                  required: true,
                  message: intl.formatMessage({ id: 'errors.required' }),
                },
              ]}
            >
              <Input placeholder="Enter mother's name" disabled={isViewMode} />
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({ id: 'certificate.marriage.age' })}
              name="bridegroomAge"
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
                min={1}
                max={150}
              />
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({ id: 'certificate.marriage.status' })}
              name="bridegroomStatus"
              rules={[
                {
                  required: true,
                  message: intl.formatMessage({ id: 'errors.required' }),
                },
              ]}
            >
              <Select placeholder="Select status" disabled={isViewMode}>
                <Select.Option value="Bachelor">
                  {intl.formatMessage({ id: 'common.bachelor' })}
                </Select.Option>
                <Select.Option value="Widower">
                  {intl.formatMessage({ id: 'common.widower' })}
                </Select.Option>
              </Select>
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({
                id: 'certificate.marriage.domicile',
              })}
              name="bridegroomDomicile"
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
                id: 'certificate.marriage.profession',
              })}
              name="bridegroomProfession"
              rules={[
                {
                  required: true,
                  message: intl.formatMessage({ id: 'errors.required' }),
                },
              ]}
            >
              <Input placeholder="Enter profession" disabled={isViewMode} />
            </Form.Item>
          </Col>
        </Row>
      </div>

      <div
        style={{
          borderTop: '1px solid #f0f0f0',
          paddingTop: 16,
          marginTop: 16,
        }}
      >
        <h3>
          {intl.formatMessage({ id: 'certificate.marriage.brideDetails' })}
        </h3>
        <Row gutter={16}>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({ id: 'certificate.marriage.name' })}
              name="brideName"
              rules={[
                {
                  required: true,
                  message: intl.formatMessage({ id: 'errors.required' }),
                },
              ]}
            >
              <Input placeholder="Enter bride name" disabled={isViewMode} />
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({ id: 'certificate.marriage.surname' })}
              name="brideSurname"
              rules={[
                {
                  required: true,
                  message: intl.formatMessage({ id: 'errors.required' }),
                },
              ]}
            >
              <Input placeholder="Enter bride surname" disabled={isViewMode} />
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({
                id: 'certificate.marriage.fathersName',
              })}
              name="brideFatherName"
              rules={[
                {
                  required: true,
                  message: intl.formatMessage({ id: 'errors.required' }),
                },
              ]}
            >
              <Input placeholder="Enter father's name" disabled={isViewMode} />
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({
                id: 'certificate.marriage.mothersName',
              })}
              name="brideMotherName"
              rules={[
                {
                  required: true,
                  message: intl.formatMessage({ id: 'errors.required' }),
                },
              ]}
            >
              <Input placeholder="Enter mother's name" disabled={isViewMode} />
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({ id: 'certificate.marriage.age' })}
              name="brideAge"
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
                min={1}
                max={150}
              />
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({ id: 'certificate.marriage.status' })}
              name="brideStatus"
              rules={[
                {
                  required: true,
                  message: intl.formatMessage({ id: 'errors.required' }),
                },
              ]}
            >
              <Select placeholder="Select status" disabled={isViewMode}>
                <Select.Option value="Spinster">
                  {intl.formatMessage({ id: 'common.spinster' })}
                </Select.Option>
                <Select.Option value="Widow">
                  {intl.formatMessage({ id: 'common.widow' })}
                </Select.Option>
              </Select>
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({
                id: 'certificate.marriage.domicile',
              })}
              name="brideDomicile"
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
                id: 'certificate.marriage.widowWhose',
              })}
              name="widowWhose"
            >
              <Input
                placeholder="Enter name of previous spouse"
                disabled={isViewMode}
              />
            </Form.Item>
          </Col>
        </Row>
      </div>

      <div
        style={{
          borderTop: '1px solid #f0f0f0',
          paddingTop: 16,
          marginTop: 16,
        }}
      >
        <h3>{intl.formatMessage({ id: 'certificate.marriage.witnesses' })}</h3>
        <Row gutter={16}>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({
                id: 'certificate.marriage.firstWitnessName',
              })}
              name="firstWitnessName"
              rules={[
                {
                  required: true,
                  message: intl.formatMessage({ id: 'errors.required' }),
                },
              ]}
            >
              <Input
                placeholder="Enter first witness name"
                disabled={isViewMode}
              />
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({
                id: 'certificate.marriage.firstWitnessSurname',
              })}
              name="firstWitnessSurname"
              rules={[
                {
                  required: true,
                  message: intl.formatMessage({ id: 'errors.required' }),
                },
              ]}
            >
              <Input
                placeholder="Enter first witness surname"
                disabled={isViewMode}
              />
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({
                id: 'certificate.marriage.firstWitnessDomicile',
              })}
              name="firstWitnessDomicile"
              rules={[
                {
                  required: true,
                  message: intl.formatMessage({ id: 'errors.required' }),
                },
              ]}
            >
              <Input
                placeholder="Enter first witness domicile"
                disabled={isViewMode}
              />
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({
                id: 'certificate.marriage.secondWitnessName',
              })}
              name="secondWitnessName"
              rules={[
                {
                  required: true,
                  message: intl.formatMessage({ id: 'errors.required' }),
                },
              ]}
            >
              <Input
                placeholder="Enter second witness name"
                disabled={isViewMode}
              />
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({
                id: 'certificate.marriage.secondWitnessSurname',
              })}
              name="secondWitnessSurname"
              rules={[
                {
                  required: true,
                  message: intl.formatMessage({ id: 'errors.required' }),
                },
              ]}
            >
              <Input
                placeholder="Enter second witness surname"
                disabled={isViewMode}
              />
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({
                id: 'certificate.marriage.secondWitnessDomicile',
              })}
              name="secondWitnessDomicile"
              rules={[
                {
                  required: true,
                  message: intl.formatMessage({ id: 'errors.required' }),
                },
              ]}
            >
              <Input
                placeholder="Enter second witness domicile"
                disabled={isViewMode}
              />
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({
                id: 'certificate.marriage.ministerName',
              })}
              name="ministerName"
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
        </Row>
      </div>

      <Row gutter={16}>
        <Col xs={24} lg={8} md={8} xl={12}>
          <Form.Item
            label={intl.formatMessage({ id: 'certificate.marriage.remarks' })}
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

export default MarriageCertificateForm;

import { ParishRegistration } from '@/types/certificate';
import { useIntl } from '@umijs/max';
import {
  Button,
  Checkbox,
  Col,
  DatePicker,
  Form,
  Input,
  Radio,
  Row,
  Switch,
} from 'antd';
import dayjs, { Dayjs } from 'dayjs';
import React, { useEffect } from 'react';

// Helper props for DatePicker Form.Items to store dates as strings (for nested Form.List items)
const dateFieldProps = {
  getValueProps: (value: string | undefined) => ({
    value: value ? dayjs(value, 'YYYY-MM-DD') : undefined,
  }),
  getValueFromEvent: (_date: Dayjs | null, dateString: string | string[]) => {
    return dateString || undefined;
  },
};

interface ParishRegistrationFormProps {
  onSubmit?: (values: any) => Promise<void>;
  initialValues?: Partial<ParishRegistration>;
  mode?: 'create' | 'update' | 'view';
  formRef?: React.RefObject<any>;
}

const ParishRegistrationForm: React.FC<ParishRegistrationFormProps> = ({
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
      const formValues: any = { ...initialValues };
      // Convert sacraments object to array for Checkbox.Group (dates are handled by dateFieldProps)
      if (formValues.headOfFamily?.sacramentsReceived) {
        const sacraments = formValues.headOfFamily.sacramentsReceived;
        formValues.headOfFamily.sacramentsReceived = [
          ...(sacraments.baptism ? ['baptism'] : []),
          ...(sacraments.firstCommunion ? ['firstCommunion'] : []),
          ...(sacraments.confirmation ? ['confirmation'] : []),
        ];
      }
      if (formValues.spouse?.sacramentsReceived) {
        const sacraments = formValues.spouse.sacramentsReceived;
        formValues.spouse.sacramentsReceived = [
          ...(sacraments.baptism ? ['baptism'] : []),
          ...(sacraments.firstCommunion ? ['firstCommunion'] : []),
          ...(sacraments.confirmation ? ['confirmation'] : []),
        ];
      }
      if (formValues.childrenLivingAtAddress) {
        formValues.childrenLivingAtAddress =
          formValues.childrenLivingAtAddress.map((child: any) => ({
            ...child,
            sacraments: child.sacraments
              ? [
                  ...(child.sacraments.baptism ? ['baptism'] : []),
                  ...(child.sacraments.firstCommunion
                    ? ['firstCommunion']
                    : []),
                  ...(child.sacraments.confirmation ? ['confirmation'] : []),
                ]
              : [],
          }));
      }
      if (formValues.otherFamilyMembersLivingAtAddress) {
        formValues.otherFamilyMembersLivingAtAddress =
          formValues.otherFamilyMembersLivingAtAddress.map((member: any) => ({
            ...member,
            sacraments: member.sacraments
              ? [
                  ...(member.sacraments.baptism ? ['baptism'] : []),
                  ...(member.sacraments.firstCommunion
                    ? ['firstCommunion']
                    : []),
                  ...(member.sacraments.confirmation ? ['confirmation'] : []),
                ]
              : [],
          }));
      }
      form.setFieldsValue(formValues);
    }
  }, [initialValues, form]);

  useEffect(() => {
    if (formRef && formRef.current !== form) {
      (formRef as any).current = form;
    }
  }, [form, formRef]);

  const generateLowerFields = (obj: any): any => {
    const result: any = {};
    for (const key in obj) {
      if (typeof obj[key] === 'string' && !key.endsWith('_lower')) {
        result[`${key}_lower`] = obj[key].toLowerCase();
      } else if (
        typeof obj[key] === 'object' &&
        obj[key] !== null &&
        !Array.isArray(obj[key])
      ) {
        const nested = generateLowerFields(obj[key]);
        Object.assign(result, nested);
      }
    }
    return result;
  };

  const handleFinish = async (values: any) => {
    if (onSubmit && !isViewMode) {
      // Dates are already strings thanks to dateFieldProps
      const processedValues = { ...values };

      // Convert sacraments array to object
      if (processedValues.headOfFamily?.sacramentsReceived) {
        const sacramentsArray = processedValues.headOfFamily.sacramentsReceived;
        processedValues.headOfFamily.sacramentsReceived = {
          baptism: sacramentsArray?.includes('baptism') || false,
          firstCommunion: sacramentsArray?.includes('firstCommunion') || false,
          confirmation: sacramentsArray?.includes('confirmation') || false,
        };
      }
      if (processedValues.spouse?.sacramentsReceived) {
        const sacramentsArray = processedValues.spouse.sacramentsReceived;
        processedValues.spouse.sacramentsReceived = {
          baptism: sacramentsArray?.includes('baptism') || false,
          firstCommunion: sacramentsArray?.includes('firstCommunion') || false,
          confirmation: sacramentsArray?.includes('confirmation') || false,
        };
      }

      // Process children arrays - ensure they exist and are arrays
      if (!processedValues.childrenLivingAtAddress) {
        processedValues.childrenLivingAtAddress = [];
      } else {
        processedValues.childrenLivingAtAddress =
          processedValues.childrenLivingAtAddress.map((child: any) => ({
            ...child,
            name_lower:
              child.name && typeof child.name === 'string'
                ? child.name.toLowerCase()
                : '',
            sacraments: child.sacraments
              ? {
                  baptism: child.sacraments.includes('baptism') || false,
                  firstCommunion:
                    child.sacraments.includes('firstCommunion') || false,
                  confirmation:
                    child.sacraments.includes('confirmation') || false,
                }
              : { baptism: false, firstCommunion: false, confirmation: false },
          }));
      }

      if (!processedValues.otherFamilyMembersLivingAtAddress) {
        processedValues.otherFamilyMembersLivingAtAddress = [];
      } else {
        processedValues.otherFamilyMembersLivingAtAddress =
          processedValues.otherFamilyMembersLivingAtAddress.map(
            (member: any) => ({
              ...member,
              name_lower:
                member.name && typeof member.name === 'string'
                  ? member.name.toLowerCase()
                  : '',
              relationWithHOF_lower:
                member.relationWithHOF &&
                typeof member.relationWithHOF === 'string'
                  ? member.relationWithHOF.toLowerCase()
                  : '',
              sacraments: member.sacraments
                ? {
                    baptism: member.sacraments.includes('baptism') || false,
                    firstCommunion:
                      member.sacraments.includes('firstCommunion') || false,
                    confirmation:
                      member.sacraments.includes('confirmation') || false,
                  }
                : {
                    baptism: false,
                    firstCommunion: false,
                    confirmation: false,
                  },
            }),
          );
      }

      if (!processedValues.childrenStudyingAbroad) {
        processedValues.childrenStudyingAbroad = [];
      } else {
        processedValues.childrenStudyingAbroad =
          processedValues.childrenStudyingAbroad.map((child: any) => ({
            ...child,
            name_lower:
              child.name && typeof child.name === 'string'
                ? child.name.toLowerCase()
                : '',
            cityCountry_lower:
              child.cityCountry && typeof child.cityCountry === 'string'
                ? child.cityCountry.toLowerCase()
                : '',
            collegeUniversity_lower:
              child.collegeUniversity &&
              typeof child.collegeUniversity === 'string'
                ? child.collegeUniversity.toLowerCase()
                : '',
            course_lower:
              child.course && typeof child.course === 'string'
                ? child.course.toLowerCase()
                : '',
          }));
      }

      // Generate _lower fields
      if (
        processedValues.formNo &&
        typeof processedValues.formNo === 'string'
      ) {
        processedValues.formNo_lower = processedValues.formNo.toLowerCase();
      }

      // Generate lower fields for nested objects
      const lowerFields = generateLowerFields(processedValues);
      Object.assign(processedValues, lowerFields);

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
              id: 'certificate.parishRegistration.formNo',
            })}
            name="formNo"
            rules={[
              {
                required: true,
                message: intl.formatMessage({ id: 'errors.required' }),
              },
            ]}
          >
            <Input placeholder="Enter form number" disabled={isViewMode} />
          </Form.Item>
        </Col>
        <Col xs={24} lg={8} md={8} xl={6}>
          <Form.Item
            label={intl.formatMessage({
              id: 'certificate.parishRegistration.parishionerNumber',
            })}
            name="parishionerNumber"
            rules={[
              {
                required: true,
                message: intl.formatMessage({ id: 'errors.required' }),
              },
            ]}
          >
            <Input
              placeholder="Enter parishioner number"
              disabled={isViewMode}
            />
          </Form.Item>
        </Col>
        <Col xs={24} lg={8} md={8} xl={6}>
          <Form.Item
            label={intl.formatMessage({
              id: 'certificate.parishRegistration.previouslyRegistered',
            })}
            name="previouslyRegistered"
            valuePropName="checked"
          >
            <Switch disabled={isViewMode} />
          </Form.Item>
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
          {intl.formatMessage({
            id: 'certificate.parishRegistration.generalInfo',
          })}
        </h3>
        <Row gutter={16}>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({
                id: 'certificate.parishRegistration.area',
              })}
              name={['generalInfo', 'area']}
              rules={[
                {
                  required: true,
                  message: intl.formatMessage({ id: 'errors.required' }),
                },
              ]}
            >
              <Input placeholder="Enter area" disabled={isViewMode} />
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({
                id: 'certificate.parishRegistration.householdMobileNo',
              })}
              name={['generalInfo', 'householdMobileNo']}
              rules={[
                {
                  required: true,
                  message: intl.formatMessage({ id: 'errors.required' }),
                },
              ]}
            >
              <Input
                placeholder="Enter household mobile number"
                disabled={isViewMode}
              />
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({
                id: 'certificate.parishRegistration.primaryLanguage',
              })}
              name={['generalInfo', 'primaryLanguageSpoken']}
              rules={[
                {
                  required: true,
                  message: intl.formatMessage({ id: 'errors.required' }),
                },
              ]}
            >
              <Input
                placeholder="Enter primary language spoken"
                disabled={isViewMode}
              />
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={12}>
            <Form.Item
              label={intl.formatMessage({
                id: 'certificate.parishRegistration.address',
              })}
              name={['generalInfo', 'address']}
              rules={[
                {
                  required: true,
                  message: intl.formatMessage({ id: 'errors.required' }),
                },
              ]}
            >
              <Input.TextArea
                rows={2}
                placeholder="Enter address"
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
        <h3>
          {intl.formatMessage({
            id: 'certificate.parishRegistration.headOfFamily',
          })}
        </h3>
        <Row gutter={16}>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({
                id: 'certificate.parishRegistration.firstName',
              })}
              name={['headOfFamily', 'firstName']}
              rules={[
                {
                  required: true,
                  message: intl.formatMessage({ id: 'errors.required' }),
                },
              ]}
            >
              <Input placeholder="Enter first name" disabled={isViewMode} />
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({
                id: 'certificate.parishRegistration.middleName',
              })}
              name={['headOfFamily', 'middleName']}
            >
              <Input placeholder="Enter middle name" disabled={isViewMode} />
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({
                id: 'certificate.parishRegistration.lastName',
              })}
              name={['headOfFamily', 'lastName']}
              rules={[
                {
                  required: true,
                  message: intl.formatMessage({ id: 'errors.required' }),
                },
              ]}
            >
              <Input placeholder="Enter last name" disabled={isViewMode} />
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({
                id: 'certificate.parishRegistration.mobileNumber',
              })}
              name={['headOfFamily', 'mobileNumber']}
              rules={[
                {
                  required: true,
                  message: intl.formatMessage({ id: 'errors.required' }),
                },
              ]}
            >
              <Input placeholder="Enter mobile number" disabled={isViewMode} />
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({
                id: 'certificate.parishRegistration.gender',
              })}
              name={['headOfFamily', 'gender']}
              rules={[
                {
                  required: true,
                  message: intl.formatMessage({ id: 'errors.required' }),
                },
              ]}
            >
              <Radio.Group disabled={isViewMode}>
                <Radio value="M">
                  {intl.formatMessage({ id: 'common.male' })}
                </Radio>
                <Radio value="F">
                  {intl.formatMessage({ id: 'common.female' })}
                </Radio>
              </Radio.Group>
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({
                id: 'certificate.parishRegistration.maritalStatus',
              })}
              name={['headOfFamily', 'maritalStatus']}
              rules={[
                {
                  required: true,
                  message: intl.formatMessage({ id: 'errors.required' }),
                },
              ]}
            >
              <Radio.Group disabled={isViewMode}>
                <Radio value="Single">
                  {intl.formatMessage({ id: 'common.single' })}
                </Radio>
                <Radio value="Married">
                  {intl.formatMessage({ id: 'common.married' })}
                </Radio>
              </Radio.Group>
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({
                id: 'certificate.parishRegistration.birthDate',
              })}
              name={['headOfFamily', 'birthDate']}
              rules={[
                {
                  required: true,
                  message: intl.formatMessage({ id: 'errors.required' }),
                },
              ]}
              {...dateFieldProps}
            >
              <DatePicker
                style={{ width: '100%' }}
                format="YYYY-MM-DD"
                disabled={isViewMode}
              />
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({
                id: 'certificate.parishRegistration.occupation',
              })}
              name={['headOfFamily', 'occupation']}
            >
              <Input placeholder="Enter occupation" disabled={isViewMode} />
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({
                id: 'certificate.parishRegistration.email',
              })}
              name={['headOfFamily', 'email']}
            >
              <Input placeholder="Enter email" disabled={isViewMode} />
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={12}>
            <Form.Item
              label={intl.formatMessage({
                id: 'certificate.parishRegistration.sacramentsReceived',
              })}
              name={['headOfFamily', 'sacramentsReceived']}
            >
              <Checkbox.Group disabled={isViewMode}>
                <Checkbox value="baptism">
                  {intl.formatMessage({
                    id: 'certificate.parishRegistration.sacramentBaptism',
                  })}
                </Checkbox>
                <Checkbox value="firstCommunion">
                  {intl.formatMessage({
                    id: 'certificate.parishRegistration.sacramentFirstCommunion',
                  })}
                </Checkbox>
                <Checkbox value="confirmation">
                  {intl.formatMessage({
                    id: 'certificate.parishRegistration.sacramentConfirmation',
                  })}
                </Checkbox>
              </Checkbox.Group>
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
          {intl.formatMessage({
            id: 'certificate.parishRegistration.spouseOptional',
          })}
        </h3>
        <Row gutter={16}>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({
                id: 'certificate.parishRegistration.firstName',
              })}
              name={['spouse', 'firstName']}
            >
              <Input placeholder="Enter first name" disabled={isViewMode} />
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({
                id: 'certificate.parishRegistration.middleName',
              })}
              name={['spouse', 'middleName']}
            >
              <Input placeholder="Enter middle name" disabled={isViewMode} />
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({
                id: 'certificate.parishRegistration.lastName',
              })}
              name={['spouse', 'lastName']}
            >
              <Input placeholder="Enter last name" disabled={isViewMode} />
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({
                id: 'certificate.parishRegistration.mobileNumber',
              })}
              name={['spouse', 'mobileNumber']}
            >
              <Input placeholder="Enter mobile number" disabled={isViewMode} />
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({
                id: 'certificate.parishRegistration.gender',
              })}
              name={['spouse', 'gender']}
            >
              <Radio.Group disabled={isViewMode}>
                <Radio value="M">
                  {intl.formatMessage({ id: 'common.male' })}
                </Radio>
                <Radio value="F">
                  {intl.formatMessage({ id: 'common.female' })}
                </Radio>
              </Radio.Group>
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({
                id: 'certificate.parishRegistration.maritalStatus',
              })}
              name={['spouse', 'maritalStatus']}
            >
              <Radio.Group disabled={isViewMode}>
                <Radio value="Single">
                  {intl.formatMessage({ id: 'common.single' })}
                </Radio>
                <Radio value="Married">
                  {intl.formatMessage({ id: 'common.married' })}
                </Radio>
              </Radio.Group>
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({
                id: 'certificate.parishRegistration.birthDate',
              })}
              name={['spouse', 'birthDate']}
              {...dateFieldProps}
            >
              <DatePicker
                style={{ width: '100%' }}
                format="YYYY-MM-DD"
                disabled={isViewMode}
              />
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({
                id: 'certificate.parishRegistration.occupation',
              })}
              name={['spouse', 'occupation']}
            >
              <Input placeholder="Enter occupation" disabled={isViewMode} />
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={6}>
            <Form.Item
              label={intl.formatMessage({
                id: 'certificate.parishRegistration.email',
              })}
              name={['spouse', 'email']}
            >
              <Input placeholder="Enter email" disabled={isViewMode} />
            </Form.Item>
          </Col>
          <Col xs={24} lg={8} md={8} xl={12}>
            <Form.Item
              label={intl.formatMessage({
                id: 'certificate.parishRegistration.sacramentsReceived',
              })}
              name={['spouse', 'sacramentsReceived']}
            >
              <Checkbox.Group disabled={isViewMode}>
                <Checkbox value="baptism">
                  {intl.formatMessage({
                    id: 'certificate.parishRegistration.sacramentBaptism',
                  })}
                </Checkbox>
                <Checkbox value="firstCommunion">
                  {intl.formatMessage({
                    id: 'certificate.parishRegistration.sacramentFirstCommunion',
                  })}
                </Checkbox>
                <Checkbox value="confirmation">
                  {intl.formatMessage({
                    id: 'certificate.parishRegistration.sacramentConfirmation',
                  })}
                </Checkbox>
              </Checkbox.Group>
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
          {intl.formatMessage({
            id: 'certificate.parishRegistration.childrenLivingAtAddress',
          })}
        </h3>
        <Form.List
          name="childrenLivingAtAddress"
          initialValue={initialValues?.childrenLivingAtAddress || []}
        >
          {(fields, { add, remove }) => (
            <>
              {fields.map(({ key, name, ...restField }) => (
                <div
                  key={key}
                  style={{
                    border: '1px solid #d9d9d9',
                    padding: 16,
                    marginBottom: 16,
                    borderRadius: 4,
                  }}
                >
                  <Row gutter={16}>
                    <Col xs={24} lg={8} md={8} xl={6}>
                      <Form.Item
                        {...restField}
                        label={intl.formatMessage({ id: 'common.name' })}
                        name={[name, 'name']}
                        rules={[
                          {
                            required: true,
                            message: intl.formatMessage({
                              id: 'errors.required',
                            }),
                          },
                        ]}
                      >
                        <Input
                          placeholder="Enter child name"
                          disabled={isViewMode}
                        />
                      </Form.Item>
                    </Col>
                    <Col xs={24} lg={8} md={8} xl={6}>
                      <Form.Item
                        {...restField}
                        label={intl.formatMessage({
                          id: 'certificate.parishRegistration.sex',
                        })}
                        name={[name, 'sex']}
                        rules={[
                          {
                            required: true,
                            message: intl.formatMessage({
                              id: 'errors.required',
                            }),
                          },
                        ]}
                      >
                        <Radio.Group disabled={isViewMode}>
                          <Radio value="M">
                            {intl.formatMessage({ id: 'common.male' })}
                          </Radio>
                          <Radio value="F">
                            {intl.formatMessage({ id: 'common.female' })}
                          </Radio>
                        </Radio.Group>
                      </Form.Item>
                    </Col>
                    <Col xs={24} lg={8} md={8} xl={6}>
                      <Form.Item
                        {...restField}
                        label={intl.formatMessage({
                          id: 'certificate.parishRegistration.birthDate',
                        })}
                        name={[name, 'birthDate']}
                        rules={[
                          {
                            required: true,
                            message: intl.formatMessage({
                              id: 'errors.required',
                            }),
                          },
                        ]}
                        {...dateFieldProps}
                      >
                        <DatePicker
                          style={{ width: '100%' }}
                          format="YYYY-MM-DD"
                          disabled={isViewMode}
                        />
                      </Form.Item>
                    </Col>
                    <Col xs={24} lg={8} md={8} xl={6}>
                      <Form.Item
                        {...restField}
                        label={intl.formatMessage({
                          id: 'certificate.parishRegistration.sacraments',
                        })}
                        name={[name, 'sacraments']}
                      >
                        <Checkbox.Group disabled={isViewMode}>
                          <Checkbox value="baptism">
                            {intl.formatMessage({
                              id: 'certificate.parishRegistration.sacramentBaptism',
                            })}
                          </Checkbox>
                          <Checkbox value="firstCommunion">
                            {intl.formatMessage({
                              id: 'certificate.parishRegistration.sacramentFirstCommunion',
                            })}
                          </Checkbox>
                          <Checkbox value="confirmation">
                            {intl.formatMessage({
                              id: 'certificate.parishRegistration.sacramentConfirmation',
                            })}
                          </Checkbox>
                        </Checkbox.Group>
                      </Form.Item>
                    </Col>
                  </Row>
                  {!isViewMode && (
                    <Button
                      type="dashed"
                      danger
                      onClick={() => remove(name)}
                      style={{ color: 'red', cursor: 'pointer' }}
                    >
                      {intl.formatMessage({ id: 'common.remove' })}
                    </Button>
                  )}
                </div>
              ))}
              {!isViewMode && (
                <button
                  type="button"
                  onClick={() => add()}
                  style={{
                    border: '1px dashed #d9d9d9',
                    padding: '8px 16px',
                    width: '100%',
                    cursor: 'pointer',
                  }}
                >
                  +{' '}
                  {intl.formatMessage({
                    id: 'certificate.parishRegistration.addChild',
                  })}
                </button>
              )}
            </>
          )}
        </Form.List>
      </div>

      <div
        style={{
          borderTop: '1px solid #f0f0f0',
          paddingTop: 16,
          marginTop: 16,
        }}
      >
        <h3>
          {intl.formatMessage({
            id: 'certificate.parishRegistration.otherFamilyMembers',
          })}
        </h3>
        <Form.List
          name="otherFamilyMembersLivingAtAddress"
          initialValue={initialValues?.otherFamilyMembersLivingAtAddress || []}
        >
          {(fields, { add, remove }) => (
            <>
              {fields.map(({ key, name, ...restField }) => (
                <div
                  key={key}
                  style={{
                    border: '1px solid #d9d9d9',
                    padding: 16,
                    marginBottom: 16,
                    borderRadius: 4,
                  }}
                >
                  <Row gutter={16}>
                    <Col xs={24} lg={8} md={8} xl={6}>
                      <Form.Item
                        {...restField}
                        label={intl.formatMessage({ id: 'common.name' })}
                        name={[name, 'name']}
                        rules={[
                          {
                            required: true,
                            message: intl.formatMessage({
                              id: 'errors.required',
                            }),
                          },
                        ]}
                      >
                        <Input
                          placeholder="Enter member name"
                          disabled={isViewMode}
                        />
                      </Form.Item>
                    </Col>
                    <Col xs={24} lg={8} md={8} xl={6}>
                      <Form.Item
                        {...restField}
                        label={intl.formatMessage({
                          id: 'certificate.parishRegistration.relationWithHOF',
                        })}
                        name={[name, 'relationWithHOF']}
                        rules={[
                          {
                            required: true,
                            message: intl.formatMessage({
                              id: 'errors.required',
                            }),
                          },
                        ]}
                      >
                        <Input
                          placeholder="Enter relation with HOF"
                          disabled={isViewMode}
                        />
                      </Form.Item>
                    </Col>
                    <Col xs={24} lg={8} md={8} xl={6}>
                      <Form.Item
                        {...restField}
                        label={intl.formatMessage({
                          id: 'certificate.parishRegistration.sex',
                        })}
                        name={[name, 'sex']}
                        rules={[
                          {
                            required: true,
                            message: intl.formatMessage({
                              id: 'errors.required',
                            }),
                          },
                        ]}
                      >
                        <Radio.Group disabled={isViewMode}>
                          <Radio value="M">
                            {intl.formatMessage({ id: 'common.male' })}
                          </Radio>
                          <Radio value="F">
                            {intl.formatMessage({ id: 'common.female' })}
                          </Radio>
                        </Radio.Group>
                      </Form.Item>
                    </Col>
                    <Col xs={24} lg={8} md={8} xl={6}>
                      <Form.Item
                        {...restField}
                        label={intl.formatMessage({
                          id: 'certificate.parishRegistration.birthDate',
                        })}
                        name={[name, 'birthDate']}
                        rules={[
                          {
                            required: true,
                            message: intl.formatMessage({
                              id: 'errors.required',
                            }),
                          },
                        ]}
                        {...dateFieldProps}
                      >
                        <DatePicker
                          style={{ width: '100%' }}
                          format="YYYY-MM-DD"
                          disabled={isViewMode}
                        />
                      </Form.Item>
                    </Col>
                    <Col xs={24} lg={8} md={8} xl={6}>
                      <Form.Item
                        {...restField}
                        label={intl.formatMessage({
                          id: 'certificate.parishRegistration.sacraments',
                        })}
                        name={[name, 'sacraments']}
                      >
                        <Checkbox.Group disabled={isViewMode}>
                          <Checkbox value="baptism">
                            {intl.formatMessage({
                              id: 'certificate.parishRegistration.sacramentBaptism',
                            })}
                          </Checkbox>
                          <Checkbox value="firstCommunion">
                            {intl.formatMessage({
                              id: 'certificate.parishRegistration.sacramentFirstCommunion',
                            })}
                          </Checkbox>
                          <Checkbox value="confirmation">
                            {intl.formatMessage({
                              id: 'certificate.parishRegistration.sacramentConfirmation',
                            })}
                          </Checkbox>
                        </Checkbox.Group>
                      </Form.Item>
                    </Col>
                  </Row>
                  {!isViewMode && (
                    <Button
                      type="dashed"
                      danger
                      onClick={() => remove(name)}
                      style={{ color: 'red', cursor: 'pointer' }}
                    >
                      {intl.formatMessage({ id: 'common.remove' })}
                    </Button>
                  )}
                </div>
              ))}
              {!isViewMode && (
                <Button
                  type="dashed"
                  danger
                  onClick={() => add()}
                  style={{
                    border: '1px dashed #d9d9d9',
                    padding: '8px 16px',
                    width: '100%',
                    cursor: 'pointer',
                  }}
                >
                  +{' '}
                  {intl.formatMessage({
                    id: 'certificate.parishRegistration.addFamilyMember',
                  })}
                </Button>
              )}
            </>
          )}
        </Form.List>
      </div>

      <div
        style={{
          borderTop: '1px solid #f0f0f0',
          paddingTop: 16,
          marginTop: 16,
        }}
      >
        <h3>
          {intl.formatMessage({
            id: 'certificate.parishRegistration.childrenStudyingAbroad',
          })}
        </h3>
        <Form.List
          name="childrenStudyingAbroad"
          initialValue={initialValues?.childrenStudyingAbroad || []}
        >
          {(fields, { add, remove }) => (
            <>
              {fields.map(({ key, name, ...restField }) => (
                <div
                  key={key}
                  style={{
                    border: '1px solid #d9d9d9',
                    padding: 16,
                    marginBottom: 16,
                    borderRadius: 4,
                  }}
                >
                  <Row gutter={16}>
                    <Col xs={24} lg={8} md={8} xl={6}>
                      <Form.Item
                        {...restField}
                        label={intl.formatMessage({ id: 'common.name' })}
                        name={[name, 'name']}
                        rules={[
                          {
                            required: true,
                            message: intl.formatMessage({
                              id: 'errors.required',
                            }),
                          },
                        ]}
                      >
                        <Input
                          placeholder="Enter child name"
                          disabled={isViewMode}
                        />
                      </Form.Item>
                    </Col>
                    <Col xs={24} lg={8} md={8} xl={6}>
                      <Form.Item
                        {...restField}
                        label={intl.formatMessage({
                          id: 'certificate.parishRegistration.contactNumber',
                        })}
                        name={[name, 'contactNumber']}
                      >
                        <Input
                          placeholder="Enter contact number"
                          disabled={isViewMode}
                        />
                      </Form.Item>
                    </Col>
                    <Col xs={24} lg={8} md={8} xl={6}>
                      <Form.Item
                        {...restField}
                        label={intl.formatMessage({
                          id: 'certificate.parishRegistration.cityCountry',
                        })}
                        name={[name, 'cityCountry']}
                      >
                        <Input
                          placeholder="Enter city/country"
                          disabled={isViewMode}
                        />
                      </Form.Item>
                    </Col>
                    <Col xs={24} lg={8} md={8} xl={6}>
                      <Form.Item
                        {...restField}
                        label={intl.formatMessage({
                          id: 'certificate.parishRegistration.collegeUniversity',
                        })}
                        name={[name, 'collegeUniversity']}
                      >
                        <Input
                          placeholder="Enter college/university"
                          disabled={isViewMode}
                        />
                      </Form.Item>
                    </Col>
                    <Col xs={24} lg={8} md={8} xl={6}>
                      <Form.Item
                        {...restField}
                        label={intl.formatMessage({
                          id: 'certificate.parishRegistration.course',
                        })}
                        name={[name, 'course']}
                      >
                        <Input
                          placeholder="Enter course"
                          disabled={isViewMode}
                        />
                      </Form.Item>
                    </Col>
                  </Row>
                  {!isViewMode && (
                    <Button
                      type="dashed"
                      danger
                      onClick={() => remove(name)}
                      style={{ color: 'red', cursor: 'pointer' }}
                    >
                      {intl.formatMessage({ id: 'common.remove' })}
                    </Button>
                  )}
                </div>
              ))}
              {!isViewMode && (
                <button
                  type="button"
                  onClick={() => add()}
                  style={{
                    border: '1px dashed #d9d9d9',
                    padding: '8px 16px',
                    width: '100%',
                    cursor: 'pointer',
                  }}
                >
                  +{' '}
                  {intl.formatMessage({
                    id: 'certificate.parishRegistration.addChildStudyingAbroad',
                  })}
                </button>
              )}
            </>
          )}
        </Form.List>
      </div>
    </Form>
  );
};

export default ParishRegistrationForm;

import {
  CertificateDeleteButton,
  ParishRegistrationForm,
  UpdateForm,
} from '@/components/CertificateManagement';
import CertificatePdfDownloadButton from '@/components/PDF/CertificatePdfDownloadButton';
import ProContainerWrapper from '@/components/ProComponentWrappers/ProContainerWrapper';
import ProTableWrapper from '@/components/ProComponentWrappers/ProTableWrapper';
import { PaginationActionItemRenderer } from '@/components/ui/Pagination/PaginationActionItemRenderer';
import useParishRegistrationsList from '@/hooks/useParishRegistrationsList';
import {
  createParishRegistration,
  deleteParishRegistration,
  updateParishRegistration,
} from '@/services/demo/ParishRegistrationController';
import { ParishRegistration } from '@/types/certificate';
import { EditOutlined, EyeOutlined, PlusOutlined } from '@ant-design/icons';
import { ActionType, ProColumns } from '@ant-design/pro-components';
import { useAccess, useIntl } from '@umijs/max';
import { Button, message, Modal, Space, Tooltip } from 'antd';
import React, { useMemo, useRef, useState } from 'react';

const ParishRegistrations: React.FC = () => {
  const [createModalVisible, setCreateModalVisible] = useState(false);
  const [updateModalVisible, setUpdateModalVisible] = useState(false);
  const [viewModalVisible, setViewModalVisible] = useState(false);
  const [selectedCertificate, setSelectedCertificate] =
    useState<ParishRegistration | null>(null);
  const createFormRef = useRef<any>();
  const access = useAccess();
  const intl = useIntl();
  const actionRef = useRef<ActionType>();
  const { fetchParishRegistrationsList, pageSize } =
    useParishRegistrationsList();

  const pageTitle = intl.formatMessage({
    id: 'menu.Home.Parish Registrations',
  });

  const handleCreate = async (values: any) => {
    try {
      const result = await createParishRegistration(values);
      if (result.success) {
        message.success(
          intl.formatMessage({
            id: 'pages.certificates.parishRegistration.createSuccess',
          }),
        );
        setCreateModalVisible(false);
        createFormRef.current?.resetFields();
        if (actionRef.current) {
          actionRef.current.reload();
        }
      } else {
        message.error(
          result.error ||
            intl.formatMessage({
              id: 'pages.certificates.parishRegistration.createFailed',
            }),
        );
      }
    } catch (error: any) {
      console.error('Error creating registration:', error);
      message.error(
        intl.formatMessage({
          id: 'pages.certificates.parishRegistration.createFailed',
        }),
      );
    }
  };

  const handleUpdate = async (values: any) => {
    try {
      if (!selectedCertificate?.id) return;
      const result = await updateParishRegistration(
        selectedCertificate.id,
        values,
      );
      if (result.success) {
        message.success(
          intl.formatMessage({
            id: 'pages.certificates.parishRegistration.updateSuccess',
          }),
        );
        setUpdateModalVisible(false);
        setSelectedCertificate(null);
        if (actionRef.current) {
          actionRef.current.reload();
        }
      } else {
        message.error(
          result.error ||
            intl.formatMessage({
              id: 'pages.certificates.parishRegistration.updateFailed',
            }),
        );
      }
    } catch (error: any) {
      console.error('Error updating registration:', error);
      message.error(
        intl.formatMessage({
          id: 'pages.certificates.parishRegistration.updateFailed',
        }),
      );
    }
  };

  const handleDelete = async (id: string) => {
    return await deleteParishRegistration(id);
  };

  const columns = useMemo<ProColumns<ParishRegistration>[]>(() => {
    return [
      {
        title: intl.formatMessage({
          id: 'certificate.parishRegistration.formNo',
        }),
        dataIndex: 'formNo',
        key: 'formNo',
      },
      {
        title: intl.formatMessage({
          id: 'certificate.parishRegistration.headOfFamily',
        }),
        key: 'headOfFamily',
        render: (_: any, record: ParishRegistration) => (
          <div>
            <div style={{ fontWeight: 500 }}>
              {record.headOfFamily?.firstName || ''}{' '}
              {record.headOfFamily?.lastName || ''}
            </div>
          </div>
        ),
      },
      {
        title: intl.formatMessage({
          id: 'certificate.parishRegistration.area',
        }),
        dataIndex: ['generalInfo', 'area'],
        key: 'area',
      },
      {
        title: intl.formatMessage({ id: 'common.created' }),
        dataIndex: 'createdAt',
        key: 'createdAt',
        valueType: 'date',
        sorter: true,
        hideInSearch: true,
        render: (_: any, record: ParishRegistration) => {
          const createdAt = record.createdAt;
          if (!createdAt) return '-';
          const date = createdAt.toDate
            ? createdAt.toDate()
            : new Date(createdAt);
          return date.toLocaleDateString();
        },
      },
      {
        title: intl.formatMessage({ id: 'common.actions' }),
        key: 'actions',
        valueType: 'option',
        render: (_: any, record: ParishRegistration) => (
          <Space size="small">
            <Tooltip title={intl.formatMessage({ id: 'common.viewDetails' })}>
              <Button
                type="link"
                size="small"
                icon={<EyeOutlined />}
                onClick={() => {
                  setSelectedCertificate(record);
                  setViewModalVisible(true);
                }}
              />
            </Tooltip>

            {access.canSeeManager && (
              <Tooltip
                title={intl.formatMessage({
                  id: 'pages.certificates.common.editRegistration',
                })}
              >
                <Button
                  type="link"
                  size="small"
                  icon={<EditOutlined />}
                  onClick={() => {
                    setSelectedCertificate(record);
                    setUpdateModalVisible(true);
                  }}
                />
              </Tooltip>
            )}

            {access.canSeeManager && (
              <CertificateDeleteButton
                certificate={
                  { ...record, id: record.id } as ParishRegistration & {
                    id: string;
                  }
                }
                onDelete={handleDelete}
                onDeleteSuccess={() => {
                  if (actionRef.current) {
                    actionRef.current.reload();
                  }
                }}
                certificateName={`Form ${record.formNo}`}
              />
            )}

            <CertificatePdfDownloadButton
              certificate={record}
              certificateType="parish-registration"
              buttonText={intl.formatMessage({ id: 'common.download' })}
              type="link"
              size="small"
              icon={false}
            />
          </Space>
        ),
      },
    ];
  }, [access.canSeeManager, intl]);

  return (
    <ProContainerWrapper title={pageTitle}>
      <ProTableWrapper<ParishRegistration>
        headerTitle={pageTitle}
        actionRef={actionRef}
        rowKey="id"
        scroll={{ x: 1200 }}
        search={{
          labelWidth: 120,
        }}
        toolBarRender={() =>
          [
            access.canSeeManager && (
              <Button
                key="create"
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => setCreateModalVisible(true)}
                style={{
                  backgroundColor: '#1677ff',
                  borderColor: '#1677ff',
                }}
              >
                {intl.formatMessage({
                  id: 'pages.certificates.parishRegistration.createButton',
                })}
              </Button>
            ),
          ].filter(Boolean)
        }
        request={async (params) => {
          const response = await fetchParishRegistrationsList({
            ...params,
          });

          return {
            data: response?.list || [],
            total: response?.total || 0,
            success: true,
          };
        }}
        columns={columns}
        pagination={{
          pageSize,
          itemRender: PaginationActionItemRenderer,
        }}
      />

      {/* Create Modal */}
      <Modal
        style={{ top: 64 }}
        title={intl.formatMessage({
          id: 'pages.certificates.parishRegistration.createTitle',
        })}
        open={createModalVisible}
        onCancel={() => {
          setCreateModalVisible(false);
          createFormRef.current?.resetFields();
        }}
        footer={[
          <Button
            key="cancel"
            onClick={() => {
              setCreateModalVisible(false);
              createFormRef.current?.resetFields();
            }}
          >
            {intl.formatMessage({ id: 'common.cancel' })}
          </Button>,
          <Button
            key="submit"
            type="primary"
            onClick={async () => {
              try {
                const values = await createFormRef.current?.validateFields();
                if (values) {
                  await handleCreate(values);
                }
              } catch (error) {
                console.error('Form validation failed:', error);
              }
            }}
          >
            {intl.formatMessage({ id: 'common.create' })}
          </Button>,
        ]}
        width={{ xs: 300, sm: 400, md: 600, lg: 800, xl: 1200 }}
        destroyOnHidden
      >
        <ParishRegistrationForm
          formRef={createFormRef}
          onSubmit={handleCreate}
          mode="create"
        />
      </Modal>

      {/* Update Modal */}
      <UpdateForm
        visible={updateModalVisible}
        onCancel={() => {
          setUpdateModalVisible(false);
          setSelectedCertificate(null);
        }}
        onSubmit={handleUpdate}
        values={selectedCertificate || {}}
        mode="update"
        formComponent={ParishRegistrationForm}
        title={intl.formatMessage({
          id: 'pages.certificates.parishRegistration.editTitle',
        })}
      />

      {/* View Modal */}
      <UpdateForm
        visible={viewModalVisible}
        onCancel={() => {
          setViewModalVisible(false);
          setSelectedCertificate(null);
        }}
        onSubmit={async () => {}}
        values={selectedCertificate || {}}
        mode="view"
        formComponent={ParishRegistrationForm}
        title={intl.formatMessage({
          id: 'pages.certificates.parishRegistration.viewTitle',
        })}
      />
    </ProContainerWrapper>
  );
};

export default ParishRegistrations;

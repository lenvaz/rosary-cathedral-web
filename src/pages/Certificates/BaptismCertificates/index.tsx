import {
  BaptismCertificateForm,
  CertificateDeleteButton,
  UpdateForm,
} from '@/components/CertificateManagement';
import CertificatePdfDownloadButton from '@/components/PDF/CertificatePdfDownloadButton';
import ProContainerWrapper from '@/components/ProComponentWrappers/ProContainerWrapper';
import ProTableWrapper from '@/components/ProComponentWrappers/ProTableWrapper';
import { PaginationActionItemRenderer } from '@/components/ui/Pagination/PaginationActionItemRenderer';
import useBaptismCertificatesList from '@/hooks/useBaptismCertificatesList';
import {
  createBaptismCertificate,
  deleteBaptismCertificate,
  updateBaptismCertificate,
} from '@/services/demo/BaptismCertificateController';
import { BaptismCertificate } from '@/types/certificate';
import { EditOutlined, EyeOutlined, PlusOutlined } from '@ant-design/icons';
import { ActionType, ProColumns } from '@ant-design/pro-components';
import { useAccess, useIntl } from '@umijs/max';
import { Button, message, Modal, Space, Tooltip } from 'antd';
import React, { useMemo, useRef, useState } from 'react';

const BaptismCertificates: React.FC = () => {
  const [createModalVisible, setCreateModalVisible] = useState(false);
  const [updateModalVisible, setUpdateModalVisible] = useState(false);
  const [viewModalVisible, setViewModalVisible] = useState(false);
  const [selectedCertificate, setSelectedCertificate] =
    useState<BaptismCertificate | null>(null);
  const createFormRef = useRef<any>();
  const access = useAccess();
  const intl = useIntl();
  const actionRef = useRef<ActionType>();
  const { fetchBaptismCertificatesList, pageSize } =
    useBaptismCertificatesList();

  const pageTitle = intl.formatMessage({
    id: 'menu.Home.Baptism Certificates',
  });

  const handleCreate = async (values: any) => {
    try {
      const result = await createBaptismCertificate(values);
      if (result.success) {
        message.success(
          intl.formatMessage({
            id: 'pages.certificates.baptism.createSuccess',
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
              id: 'pages.certificates.baptism.createFailed',
            }),
        );
      }
    } catch (error: any) {
      console.error('Error creating certificate:', error);
      message.error(
        intl.formatMessage({ id: 'pages.certificates.baptism.createFailed' }),
      );
    }
  };

  const handleUpdate = async (values: any) => {
    try {
      if (!selectedCertificate?.id) return;
      const result = await updateBaptismCertificate(
        selectedCertificate.id,
        values,
      );
      if (result.success) {
        message.success(
          intl.formatMessage({
            id: 'pages.certificates.baptism.updateSuccess',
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
              id: 'pages.certificates.baptism.updateFailed',
            }),
        );
      }
    } catch (error: any) {
      console.error('Error updating certificate:', error);
      message.error(
        intl.formatMessage({ id: 'pages.certificates.baptism.updateFailed' }),
      );
    }
  };

  const handleDelete = async (id: string) => {
    return await deleteBaptismCertificate(id);
  };

  const columns = useMemo<ProColumns<BaptismCertificate>[]>(() => {
    return [
      {
        title: intl.formatMessage({ id: 'certificate.baptism.baptismNo' }),
        dataIndex: 'baptismNo',
        key: 'baptismNo',
      },
      {
        title: intl.formatMessage({ id: 'common.name' }),
        dataIndex: 'name',
        key: 'name',
        render: (_: any, record: BaptismCertificate) => (
          <div>
            <div style={{ fontWeight: 500 }}>
              {record.name} {record.surname || ''}
            </div>
          </div>
        ),
      },
      {
        title: intl.formatMessage({ id: 'certificate.baptism.baptismYear' }),
        dataIndex: 'baptismYear',
        key: 'baptismYear',
      },
      {
        title: intl.formatMessage({ id: 'certificate.baptism.dateOfBaptism' }),
        dataIndex: 'dateOfBaptism',
        key: 'dateOfBaptism',
        valueType: 'date',
        sorter: true,
        hideInSearch: true,
        render: (_: any, record: BaptismCertificate) => {
          if (!record.dateOfBaptism) return '-';
          try {
            const date = new Date(record.dateOfBaptism);
            return date.toLocaleDateString();
          } catch {
            return record.dateOfBaptism;
          }
        },
      },
      {
        title: intl.formatMessage({ id: 'common.created' }),
        dataIndex: 'createdAt',
        key: 'createdAt',
        valueType: 'date',
        sorter: true,
        hideInSearch: true,
        render: (_: any, record: BaptismCertificate) => {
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
        render: (_: any, record: BaptismCertificate) => (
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
                  id: 'pages.certificates.common.editCertificate',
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
                  { ...record, id: record.id } as BaptismCertificate & {
                    id: string;
                  }
                }
                onDelete={handleDelete}
                onDeleteSuccess={() => {
                  if (actionRef.current) {
                    actionRef.current.reload();
                  }
                }}
                certificateName={`${record.name} ${record.surname || ''}`}
              />
            )}

            <CertificatePdfDownloadButton
              certificate={record}
              certificateType="baptism"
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
      <ProTableWrapper<BaptismCertificate>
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
                  id: 'pages.certificates.baptism.createButton',
                })}
              </Button>
            ),
          ].filter(Boolean)
        }
        request={async (params) => {
          const response = await fetchBaptismCertificatesList({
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
          id: 'pages.certificates.baptism.createTitle',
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
        <BaptismCertificateForm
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
        formComponent={BaptismCertificateForm}
        title={intl.formatMessage({
          id: 'pages.certificates.baptism.editTitle',
        })}
        width={800}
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
        formComponent={BaptismCertificateForm}
        title={intl.formatMessage({
          id: 'pages.certificates.baptism.viewTitle',
        })}
        width={800}
      />
    </ProContainerWrapper>
  );
};

export default BaptismCertificates;

import {
  BurialCertificateForm,
  CertificateDeleteButton,
  UpdateForm,
} from '@/components/CertificateManagement';
import CertificatePdfDownloadButton from '@/components/PDF/CertificatePdfDownloadButton';
import ProContainerWrapper from '@/components/ProComponentWrappers/ProContainerWrapper';
import ProTableWrapper from '@/components/ProComponentWrappers/ProTableWrapper';
import { PaginationActionItemRenderer } from '@/components/ui/Pagination/PaginationActionItemRenderer';
import useBurialCertificatesList from '@/hooks/useBurialCertificatesList';
import {
  createBurialCertificate,
  deleteBurialCertificate,
  updateBurialCertificate,
} from '@/services/demo/BurialCertificateController';
import { BurialCertificate } from '@/types/certificate';
import { EditOutlined, EyeOutlined, PlusOutlined } from '@ant-design/icons';
import { ActionType, ProColumns } from '@ant-design/pro-components';
import { useAccess, useIntl } from '@umijs/max';
import { Button, message, Modal, Space, Tooltip } from 'antd';
import React, { useMemo, useRef, useState } from 'react';

const BurialCertificates: React.FC = () => {
  const [createModalVisible, setCreateModalVisible] = useState(false);
  const [updateModalVisible, setUpdateModalVisible] = useState(false);
  const [viewModalVisible, setViewModalVisible] = useState(false);
  const [selectedCertificate, setSelectedCertificate] =
    useState<BurialCertificate | null>(null);
  const createFormRef = useRef<any>();
  const access = useAccess();
  const intl = useIntl();
  const actionRef = useRef<ActionType>();
  const { fetchBurialCertificatesList, pageSize } = useBurialCertificatesList();

  const pageTitle = intl.formatMessage({ id: 'menu.Home.Burial Certificates' });

  const handleCreate = async (values: any) => {
    try {
      const result = await createBurialCertificate(values);
      if (result.success) {
        message.success(
          intl.formatMessage({ id: 'pages.certificates.burial.createSuccess' }),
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
              id: 'pages.certificates.burial.createFailed',
            }),
        );
      }
    } catch (error: any) {
      console.error('Error creating certificate:', error);
      message.error(
        intl.formatMessage({ id: 'pages.certificates.burial.createFailed' }),
      );
    }
  };

  const handleUpdate = async (values: any) => {
    try {
      if (!selectedCertificate?.id) return;
      const result = await updateBurialCertificate(
        selectedCertificate.id,
        values,
      );
      if (result.success) {
        message.success(
          intl.formatMessage({ id: 'pages.certificates.burial.updateSuccess' }),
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
              id: 'pages.certificates.burial.updateFailed',
            }),
        );
      }
    } catch (error: any) {
      console.error('Error updating certificate:', error);
      message.error(
        intl.formatMessage({ id: 'pages.certificates.burial.updateFailed' }),
      );
    }
  };

  const handleDelete = async (id: string) => {
    return await deleteBurialCertificate(id);
  };

  const columns = useMemo<ProColumns<BurialCertificate>[]>(() => {
    return [
      {
        title: intl.formatMessage({ id: 'certificate.burial.registerNumber' }),
        dataIndex: 'registerNumber',
        key: 'registerNumber',
      },
      {
        title: intl.formatMessage({ id: 'common.name' }),
        dataIndex: 'name',
        key: 'name',
        render: (_: any, record: BurialCertificate) => (
          <div>
            <div style={{ fontWeight: 500 }}>
              {record.name} {record.surname}
            </div>
          </div>
        ),
      },
      {
        title: intl.formatMessage({ id: 'certificate.burial.dateOfBurial' }),
        dataIndex: 'dateOfBurial',
        key: 'dateOfBurial',
        valueType: 'date',
        sorter: true,
        hideInSearch: true,
        render: (_: any, record: BurialCertificate) => {
          if (!record.dateOfBurial) return '-';
          try {
            const date = new Date(record.dateOfBurial);
            return date.toLocaleDateString();
          } catch {
            return record.dateOfBurial;
          }
        },
      },
      {
        title: intl.formatMessage({ id: 'certificate.burial.age' }),
        dataIndex: 'age',
        key: 'age',
        hideInSearch: true,
      },
      {
        title: intl.formatMessage({ id: 'common.created' }),
        dataIndex: 'createdAt',
        key: 'createdAt',
        valueType: 'date',
        sorter: true,
        hideInSearch: true,
        render: (_: any, record: BurialCertificate) => {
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
        render: (_: any, record: BurialCertificate) => (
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

            {access.canSeeManager && record.id && (
              <CertificateDeleteButton
                certificate={
                  { ...record, id: record.id } as BurialCertificate & {
                    id: string;
                  }
                }
                onDelete={handleDelete}
                onDeleteSuccess={() => {
                  if (actionRef.current) {
                    actionRef.current.reload();
                  }
                }}
                certificateName={`${record.name} ${record.surname}`}
              />
            )}

            {record.id && (
              <CertificatePdfDownloadButton
                certificate={record}
                certificateType="burial"
                buttonText={intl.formatMessage({ id: 'common.download' })}
                type="link"
                size="small"
                icon={false}
              />
            )}
          </Space>
        ),
      },
    ];
  }, [access.canSeeManager, intl]);

  return (
    <ProContainerWrapper title={pageTitle}>
      <ProTableWrapper<BurialCertificate>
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
                  id: 'pages.certificates.burial.createButton',
                })}
              </Button>
            ),
          ].filter(Boolean)
        }
        request={async (params) => {
          const response = await fetchBurialCertificatesList({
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
          id: 'pages.certificates.burial.createTitle',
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
                console.log('values', values);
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
        <BurialCertificateForm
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
        formComponent={BurialCertificateForm}
        title={intl.formatMessage({
          id: 'pages.certificates.burial.editTitle',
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
        formComponent={BurialCertificateForm}
        title={intl.formatMessage({
          id: 'pages.certificates.burial.viewTitle',
        })}
      />
    </ProContainerWrapper>
  );
};

export default BurialCertificates;

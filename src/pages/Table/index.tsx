import ProContainerWrapper from '@/components/ProComponentWrappers/ProContainerWrapper';
import ProTableWrapper from '@/components/ProComponentWrappers/ProTableWrapper';
import services from '@/services/demo';
import {
  ActionType,
  FooterToolbar,
  ProColumns,
  ProDescriptions,
  ProDescriptionsItemProps,
} from '@ant-design/pro-components';
import { useIntl } from '@umijs/max';
import { Button, Divider, Drawer, message } from 'antd';
import React, { useMemo, useRef, useState } from 'react';
import CreateForm from './components/CreateForm';
import UpdateForm, { FormValueType } from './components/UpdateForm';

const { addUser, queryUserList, deleteUser, modifyUser } =
  services.UserController;

/**
 * Add node
 * @param fields
 */
const handleAdd = async (fields: API.UserInfo) => {
  const hide = message.loading('Adding...');
  try {
    await addUser({ ...fields });
    hide();
    message.success('Added successfully');
    return true;
  } catch (error) {
    hide();
    message.error('Failed to add, please try again!');
    return false;
  }
};

/**
 * Update node
 * @param fields
 */
const handleUpdate = async (fields: FormValueType) => {
  const hide = message.loading('Configuring...');
  try {
    await modifyUser(
      {
        userId: fields.id || '',
      },
      {
        name: fields.name || '',
        nickName: fields.nickName || '',
        email: fields.email || '',
      },
    );
    hide();

    message.success('Configuration successful');
    return true;
  } catch (error) {
    hide();
    message.error('Configuration failed, please try again!');
    return false;
  }
};

/**
 * Delete node
 * @param selectedRows
 */
const handleRemove = async (selectedRows: API.UserInfo[]) => {
  const hide = message.loading('Deleting...');
  if (!selectedRows) return true;
  try {
    await deleteUser({
      userId: selectedRows.find((row) => row.id)?.id || '',
    });
    hide();
    message.success('Deleted successfully, refreshing...');
    return true;
  } catch (error) {
    hide();
    message.error('Delete failed, please try again');
    return false;
  }
};

const TableList: React.FC<unknown> = () => {
  const intl = useIntl();
  const [createModalVisible, handleModalVisible] = useState<boolean>(false);
  const [updateModalVisible, handleUpdateModalVisible] =
    useState<boolean>(false);
  const [stepFormValues, setStepFormValues] = useState({});
  const actionRef = useRef<ActionType>();
  const [row, setRow] = useState<API.UserInfo>();
  const [selectedRowsState, setSelectedRows] = useState<API.UserInfo[]>([]);
  const columns = useMemo<ProColumns<API.UserInfo>[]>(() => {
    return [
      {
        title: intl.formatMessage({ id: 'pages.table.list.columns.name' }),
        dataIndex: 'name',
        tip: intl.formatMessage({ id: 'pages.table.list.columns.nameTip' }),
        formItemProps: {
          rules: [
            {
              required: true,
              message: intl.formatMessage({
                id: 'pages.table.list.columns.nameRequired',
              }),
            },
          ],
        },
      },
      {
        title: intl.formatMessage({ id: 'pages.table.list.columns.nickname' }),
        dataIndex: 'nickName',
        valueType: 'text',
      },
      {
        title: intl.formatMessage({ id: 'pages.table.list.columns.gender' }),
        dataIndex: 'gender',
        hideInForm: true,
        valueEnum: {
          0: {
            text: intl.formatMessage({ id: 'common.male' }),
            status: 'MALE',
          },
          1: {
            text: intl.formatMessage({ id: 'common.female' }),
            status: 'FEMALE',
          },
        },
      },
      {
        title: intl.formatMessage({ id: 'pages.table.list.columns.actions' }),
        dataIndex: 'option',
        valueType: 'option',
        render: (_, record) => (
          <>
            <a
              onClick={() => {
                handleUpdateModalVisible(true);
                setStepFormValues(record);
              }}
            >
              {intl.formatMessage({ id: 'pages.table.list.actions.configure' })}
            </a>
            <Divider type="vertical" />
            <a href="">
              {intl.formatMessage({
                id: 'pages.table.list.actions.subscribeAlerts',
              })}
            </a>
          </>
        ),
      },
    ];
  }, [intl]);

  const descriptionColumns = useMemo<
    ProDescriptionsItemProps<API.UserInfo>[]
  >(() => {
    return [
      {
        title: intl.formatMessage({ id: 'pages.table.list.columns.name' }),
        dataIndex: 'name',
        tip: intl.formatMessage({ id: 'pages.table.list.columns.nameTip' }),
      },
      {
        title: intl.formatMessage({ id: 'pages.table.list.columns.nickname' }),
        dataIndex: 'nickName',
        valueType: 'text',
      },
      {
        title: intl.formatMessage({ id: 'pages.table.list.columns.gender' }),
        dataIndex: 'gender',
        valueEnum: {
          0: {
            text: intl.formatMessage({ id: 'common.male' }),
            status: 'MALE',
          },
          1: {
            text: intl.formatMessage({ id: 'common.female' }),
            status: 'FEMALE',
          },
        },
      },
    ];
  }, [intl]);

  return (
    <ProContainerWrapper
      title={intl.formatMessage({ id: 'pages.table.list.pageTitle' })}
    >
      <ProTableWrapper<API.UserInfo>
        headerTitle={intl.formatMessage({ id: 'pages.table.list.headerTitle' })}
        actionRef={actionRef}
        rowKey="id"
        search={{
          labelWidth: 120,
        }}
        toolBarRender={() => [
          <Button
            key="1"
            type="primary"
            onClick={() => handleModalVisible(true)}
          >
            {intl.formatMessage({ id: 'pages.table.list.new' })}
          </Button>,
        ]}
        request={async (params, sorter, filter) => {
          const { data, success } = await queryUserList({
            ...params,
            // FIXME: remove @ts-ignore
            // @ts-ignore
            sorter,
            filter,
          });
          return {
            data: data?.list || [],
            success,
          };
        }}
        columns={columns}
        rowSelection={{
          onChange: (_, selectedRows) => setSelectedRows(selectedRows),
        }}
      />
      {selectedRowsState?.length > 0 && (
        <FooterToolbar
          extra={
            <div>
              {intl.formatMessage({ id: 'pages.table.list.selected' })}{' '}
              <a style={{ fontWeight: 600 }}>{selectedRowsState.length}</a>{' '}
              {intl.formatMessage({ id: 'pages.table.list.items' })}&nbsp;&nbsp;
            </div>
          }
        >
          <Button
            onClick={async () => {
              await handleRemove(selectedRowsState);
              setSelectedRows([]);
              actionRef.current?.reloadAndRest?.();
            }}
          >
            {intl.formatMessage({ id: 'pages.table.list.batchDelete' })}
          </Button>
          <Button type="primary">
            {intl.formatMessage({ id: 'pages.table.list.batchApprove' })}
          </Button>
        </FooterToolbar>
      )}
      <CreateForm
        onCancel={() => handleModalVisible(false)}
        modalVisible={createModalVisible}
      >
        <ProTableWrapper<API.UserInfo>
          onSubmit={async (value) => {
            const success = await handleAdd(value);
            if (success) {
              handleModalVisible(false);
              if (actionRef.current) {
                actionRef.current.reload();
              }
            }
          }}
          rowKey="id"
          type="form"
          columns={columns}
        />
      </CreateForm>
      {stepFormValues && Object.keys(stepFormValues).length ? (
        <UpdateForm
          onSubmit={async (value) => {
            const success = await handleUpdate(value);
            if (success) {
              handleUpdateModalVisible(false);
              setStepFormValues({});
              if (actionRef.current) {
                actionRef.current.reload();
              }
            }
          }}
          onCancel={() => {
            handleUpdateModalVisible(false);
            setStepFormValues({});
          }}
          updateModalVisible={updateModalVisible}
          values={stepFormValues}
        />
      ) : null}

      <Drawer
        width={600}
        open={!!row}
        onClose={() => {
          setRow(undefined);
        }}
        closable={false}
      >
        {row?.name && (
          <ProDescriptions<API.UserInfo>
            column={2}
            title={row?.name}
            request={async () => ({
              data: row || {},
            })}
            params={{
              id: row?.name,
            }}
            columns={descriptionColumns}
          />
        )}
      </Drawer>
    </ProContainerWrapper>
  );
};

export default TableList;

import { InviteUserModal } from '@/components/InviteUser';
import ProContainerWrapper from '@/components/ProComponentWrappers/ProContainerWrapper';
import ProTableWrapper from '@/components/ProComponentWrappers/ProTableWrapper';
import { PaginationActionItemRenderer } from '@/components/ui/Pagination/PaginationActionItemRenderer';
import { UpdateForm, UserDeleteButton } from '@/components/UserManagement';
import useUsersList from '@/hooks/useUsersList';
import { UserRole } from '@/types/enums';
import { db } from '@/utils/firebase';
import {
  CopyOutlined,
  EditOutlined,
  EyeOutlined,
  PlusOutlined,
  RedoOutlined,
} from '@ant-design/icons';
import { ActionType, ProColumns } from '@ant-design/pro-components';
import { useAccess, useIntl } from '@umijs/max';
import { Button, message, Popconfirm, Space, Tag, Tooltip } from 'antd';
import { doc, updateDoc } from 'firebase/firestore';
import { getFunctions, httpsCallable } from 'firebase/functions';
import React, { useCallback, useMemo, useRef, useState } from 'react';

interface UserData {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: boolean;
  phoneNumber?: string;
  createdAt: any;
  invitedBy?: string;
  invitationLink?: string;
}

const Users: React.FC = () => {
  const [inviteModalVisible, setInviteModalVisible] = useState(false);
  const [updateModalVisible, setUpdateModalVisible] = useState(false);
  const [viewModalVisible, setViewModalVisible] = useState(false);
  const [selectedUser, setSelectedUser] = useState<UserData | null>(null);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const access = useAccess();
  const intl = useIntl();
  const actionRef = useRef<ActionType>();
  const { fetchUsersList, pageSize } = useUsersList();

  const handleInviteUser = async () => {
    message.success(intl.formatMessage({ id: 'pages.invite.inviteSuccess' }));
    if (actionRef.current) {
      actionRef.current.reload();
    }
  };

  const handleUpdateUser = async (values: any) => {
    try {
      if (!selectedUser?.id) return;

      const userRef = doc(db, 'users', selectedUser.id);
      await updateDoc(userRef, {
        role: values.role,
        phoneNumber: values.phoneNumber,
        name: values.name,
        name_lower: values.name ? values.name.toLowerCase() : '',
        updatedAt: new Date(),
      });

      message.success(intl.formatMessage({ id: 'pages.users.userUpdated' }));
      setUpdateModalVisible(false);
      setSelectedUser(null);
      if (actionRef.current) {
        actionRef.current.reload();
      }
    } catch (error: any) {
      console.error('Error updating user:', error);
      message.error(intl.formatMessage({ id: 'pages.users.userUpdateFailed' }));
    }
  };

  const handleCopyInviteLink = useCallback(
    async (user: UserData) => {
      if (user.invitationLink) {
        try {
          await navigator.clipboard.writeText(user.invitationLink);
          message.success(
            intl.formatMessage({ id: 'pages.users.invitationLinkCopied' }),
          );
        } catch (error) {
          message.error(
            intl.formatMessage({ id: 'pages.users.invitationLinkFailed' }),
          );
        }
      } else {
        message.warning(
          intl.formatMessage({ id: 'pages.users.noInvitationLink' }),
        );
      }
    },
    [intl],
  );

  const handleToggleUserStatus = useCallback(
    async (userId: string, currentStatus: boolean) => {
      setActionLoading(userId);
      try {
        const functions = getFunctions();
        const updateUserStatus = httpsCallable(functions, 'updateUserStatus');

        const result = await updateUserStatus({
          userId: userId,
          status: !currentStatus,
        });

        const response = result.data as any;

        if (response.success) {
          message.success(
            !currentStatus
              ? intl.formatMessage({ id: 'pages.users.userActivated' })
              : intl.formatMessage({ id: 'pages.users.userDeactivated' }),
          );
          if (actionRef.current) {
            actionRef.current.reload();
          }
        } else {
          message.error(
            response.error ||
              intl.formatMessage({ id: 'pages.users.userStatusUpdateFailed' }),
          );
        }
      } catch (error: any) {
        console.error('Error updating user status:', error);
        message.error(
          intl.formatMessage({ id: 'pages.users.userStatusUpdateFailed' }),
        );
      } finally {
        setActionLoading(null);
      }
    },
    [intl],
  );

  const handleRegenerateInviteLink = useCallback(
    async (email: string) => {
      setActionLoading(email);
      try {
        const functions = getFunctions();
        const regenerateInviteLink = httpsCallable(
          functions,
          'regenerateInviteLink',
        );

        const result = await regenerateInviteLink({ email });
        const response = result.data as any;

        if (response.success && response.data.invitationLink) {
          // Copy to clipboard
          if (navigator.clipboard) {
            await navigator.clipboard.writeText(response.data.invitationLink);
            message.success(
              intl.formatMessage({ id: 'pages.users.invitationLinkCopied' }),
            );
          } else {
            message.success(
              intl.formatMessage({ id: 'pages.users.inviteLinkRegenerated' }),
            );
          }
          if (actionRef.current) {
            actionRef.current.reload();
          }
        } else {
          message.error(
            response.error ||
              intl.formatMessage({
                id: 'pages.users.inviteLinkRegenerateFailed',
              }),
          );
        }
      } catch (error: any) {
        console.error('Error regenerating invite link:', error);
        message.error(
          intl.formatMessage({ id: 'pages.users.inviteLinkRegenerateFailed' }),
        );
      } finally {
        setActionLoading(null);
      }
    },
    [intl],
  );

  const getRoleColor = (role: UserRole) => {
    const colors = {
      [UserRole.Admin]: 'red',
      [UserRole.Manager]: 'orange',
      [UserRole.Employee]: 'blue',
      [UserRole.User]: 'green',
      [UserRole.Viewer]: 'default',
    };
    return colors[role] || 'default';
  };

  const columns = useMemo<ProColumns<UserData>[]>(() => {
    return [
      {
        title: intl.formatMessage({ id: 'pages.users.name' }),
        dataIndex: 'name',
        key: 'name',
        render: (_: any, record: UserData) => (
          <div>
            <div style={{ fontWeight: 500 }}>{record.name}</div>
            <div style={{ fontSize: '12px', color: '#666' }}>
              {record.email}
            </div>
          </div>
        ),
      },
      {
        title: intl.formatMessage({ id: 'pages.users.role' }),
        dataIndex: 'role',
        key: 'role',
        valueType: 'select',
        valueEnum: {
          [UserRole.Admin]: {
            text: intl.formatMessage({ id: 'roles.admin' }),
            status: 'Error',
          },
          [UserRole.Manager]: {
            text: intl.formatMessage({ id: 'roles.manager' }),
            status: 'Warning',
          },
          [UserRole.Employee]: {
            text: intl.formatMessage({ id: 'roles.employee' }),
            status: 'Processing',
          },
          [UserRole.User]: {
            text: intl.formatMessage({ id: 'roles.user' }),
            status: 'Success',
          },
          [UserRole.Viewer]: {
            text: intl.formatMessage({ id: 'roles.viewer' }),
            status: 'Default',
          },
        },
        render: (_: any, record: UserData) => (
          <Tag color={getRoleColor(record.role)}>
            {intl.formatMessage({ id: `roles.${record.role}` })}
          </Tag>
        ),
      },
      {
        title: intl.formatMessage({ id: 'pages.users.phone' }),
        dataIndex: 'phoneNumber',
        key: 'phoneNumber',
        render: (_: any, record: UserData) => record.phoneNumber || '-',
      },
      {
        title: intl.formatMessage({ id: 'pages.users.email' }),
        dataIndex: 'email',
        key: 'email',
        render: (_: any, record: UserData) => record.email || '-',
      },
      {
        title: intl.formatMessage({ id: 'pages.users.status' }),
        dataIndex: 'status',
        key: 'status',
        valueType: 'select',
        valueEnum: {
          true: {
            text: intl.formatMessage({ id: 'pages.users.active' }),
            status: 'Success',
          },
          false: {
            text: intl.formatMessage({ id: 'pages.users.inactive' }),
            status: 'Error',
          },
        },
        render: (_: any, record: UserData) => (
          <Tag color={record.status ? 'success' : 'error'}>
            {record.status
              ? intl.formatMessage({ id: 'pages.users.active' })
              : intl.formatMessage({ id: 'pages.users.inactive' })}
          </Tag>
        ),
      },
      {
        title: intl.formatMessage({ id: 'pages.users.created' }),
        dataIndex: 'createdAt',
        key: 'createdAt',
        valueType: 'date',
        sorter: true,
        hideInSearch: true,
        render: (_: any, record: UserData) => {
          const createdAt = record.createdAt;
          if (!createdAt) return '-';
          const date = createdAt.toDate
            ? createdAt.toDate()
            : new Date(createdAt);
          return date.toLocaleDateString();
        },
      },
      {
        title: intl.formatMessage({ id: 'pages.users.actions' }),
        key: 'actions',
        valueType: 'option',
        render: (_: any, record: UserData) => (
          <Space size="small">
            {/* Copy Invite Link */}
            {record.invitationLink && (
              <Tooltip
                title={intl.formatMessage({ id: 'pages.users.copyInviteLink' })}
              >
                <Button
                  type="link"
                  size="small"
                  icon={<CopyOutlined />}
                  onClick={() => handleCopyInviteLink(record)}
                />
              </Tooltip>
            )}

            {/* Regenerate Invite Link */}
            {access.canSeeManager && record.invitationLink && (
              <Tooltip
                title={intl.formatMessage({
                  id: 'pages.users.regenerateInviteLink',
                })}
              >
                <Button
                  type="link"
                  size="small"
                  icon={<RedoOutlined />}
                  loading={actionLoading === record.email}
                  onClick={() => handleRegenerateInviteLink(record.email)}
                />
              </Tooltip>
            )}

            {/* View User */}
            <Tooltip
              title={intl.formatMessage({ id: 'pages.users.viewDetails' })}
            >
              <Button
                type="link"
                size="small"
                icon={<EyeOutlined />}
                onClick={() => {
                  setSelectedUser(record);
                  setViewModalVisible(true);
                }}
              />
            </Tooltip>

            {/* Edit User */}
            {access.canSeeManager && (
              <Tooltip
                title={intl.formatMessage({ id: 'pages.users.editUser' })}
              >
                <Button
                  type="link"
                  size="small"
                  icon={<EditOutlined />}
                  onClick={() => {
                    setSelectedUser(record);
                    setUpdateModalVisible(true);
                  }}
                />
              </Tooltip>
            )}

            {/* Toggle Status */}
            {access.canSeeAdmin && (
              <Popconfirm
                title={
                  record.status
                    ? intl.formatMessage({
                        id: 'pages.users.deactivateConfirm',
                      })
                    : intl.formatMessage({ id: 'pages.users.activateConfirm' })
                }
                description=""
                onConfirm={() =>
                  handleToggleUserStatus(record.id, record.status)
                }
                okText={intl.formatMessage({ id: 'common.yes' })}
                cancelText={intl.formatMessage({ id: 'common.no' })}
              >
                <Button
                  size="small"
                  loading={actionLoading === record.id}
                  type={record.status ? 'default' : 'primary'}
                >
                  {record.status
                    ? intl.formatMessage({ id: 'pages.users.deactivate' })
                    : intl.formatMessage({ id: 'pages.users.activate' })}
                </Button>
              </Popconfirm>
            )}

            {/* Delete User */}
            {access.canSeeAdmin && (
              <UserDeleteButton
                user={record}
                onDeleteSuccess={() => {
                  if (actionRef.current) {
                    actionRef.current.reload();
                  }
                }}
              />
            )}
          </Space>
        ),
      },
    ];
  }, [
    access.canSeeAdmin,
    access.canSeeManager,
    actionLoading,
    handleCopyInviteLink,
    handleRegenerateInviteLink,
    handleToggleUserStatus,
    intl,
  ]);

  return (
    <ProContainerWrapper
      title={intl.formatMessage({ id: 'pages.users.title' })}
    >
      <ProTableWrapper<UserData>
        headerTitle={intl.formatMessage({ id: 'menu.Home.Users' })}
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
                key="invite"
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => setInviteModalVisible(true)}
                style={{
                  backgroundColor: '#3fc68a',
                  borderColor: '#3fc68a',
                }}
              >
                {intl.formatMessage({ id: 'pages.users.inviteUser' })}
              </Button>
            ),
          ].filter(Boolean)
        }
        request={async (params) => {
          // Convert status string to boolean if needed
          if (params.status === 'true') {
            params.status = true;
          } else if (params.status === 'false') {
            params.status = false;
          }

          const response = await fetchUsersList({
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

      <InviteUserModal
        visible={inviteModalVisible}
        onCancel={() => setInviteModalVisible(false)}
        onSubmit={handleInviteUser}
      />

      {/* Edit User Modal */}
      <UpdateForm
        visible={updateModalVisible}
        onCancel={() => {
          setUpdateModalVisible(false);
          setSelectedUser(null);
        }}
        onSubmit={handleUpdateUser}
        values={selectedUser || {}}
        mode="update"
      />

      {/* View User Modal */}
      <UpdateForm
        visible={viewModalVisible}
        onCancel={() => {
          setViewModalVisible(false);
          setSelectedUser(null);
        }}
        onSubmit={async () => {
          // No-op for view mode
        }}
        values={selectedUser || {}}
        mode="view"
      />
    </ProContainerWrapper>
  );
};

export default Users;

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
import { useAccess } from '@umijs/max';
import { Button, message, Popconfirm, Space, Tag, Tooltip } from 'antd';
import { doc, updateDoc } from 'firebase/firestore';
import { getFunctions, httpsCallable } from 'firebase/functions';
import React, { useRef, useState } from 'react';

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
  const actionRef = useRef<ActionType>();
  const { fetchUsersList, pageSize } = useUsersList();

  const handleInviteUser = async (values: any) => {
    message.success(`User ${values.name} invited successfully!`);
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

      message.success('User updated successfully!');
      setUpdateModalVisible(false);
      setSelectedUser(null);
      if (actionRef.current) {
        actionRef.current.reload();
      }
    } catch (error: any) {
      console.error('Error updating user:', error);
      message.error('Failed to update user');
    }
  };

  const handleCopyInviteLink = async (user: UserData) => {
    if (user.invitationLink) {
      try {
        await navigator.clipboard.writeText(user.invitationLink);
        message.success('Invitation link copied to clipboard!');
      } catch (error) {
        message.error('Failed to copy invitation link');
      }
    } else {
      message.warning('No invitation link available for this user');
    }
  };

  const handleToggleUserStatus = async (
    userId: string,
    currentStatus: boolean,
  ) => {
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
          `User ${!currentStatus ? 'activated' : 'deactivated'} successfully!`,
        );
        if (actionRef.current) {
          actionRef.current.reload();
        }
      } else {
        message.error(response.error || 'Failed to update user status');
      }
    } catch (error: any) {
      console.error('Error updating user status:', error);
      message.error('Failed to update user status');
    } finally {
      setActionLoading(null);
    }
  };

  const handleRegenerateInviteLink = async (email: string) => {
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
          message.success('New invitation link copied to clipboard!');
        } else {
          message.success('New invitation link generated!');
        }
        if (actionRef.current) {
          actionRef.current.reload();
        }
      } else {
        message.error(response.error || 'Failed to regenerate invitation link');
      }
    } catch (error: any) {
      console.error('Error regenerating invite link:', error);
      message.error('Failed to regenerate invitation link');
    } finally {
      setActionLoading(null);
    }
  };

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

  const columns: ProColumns<UserData>[] = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      render: (_: any, record: UserData) => (
        <div>
          <div style={{ fontWeight: 500 }}>{record.name}</div>
          <div style={{ fontSize: '12px', color: '#666' }}>{record.email}</div>
        </div>
      ),
    },
    {
      title: 'Role',
      dataIndex: 'role',
      key: 'role',
      valueType: 'select',
      valueEnum: {
        [UserRole.Admin]: { text: 'Admin', status: 'Error' },
        [UserRole.Manager]: { text: 'Manager', status: 'Warning' },
        [UserRole.Employee]: { text: 'Employee', status: 'Processing' },
        [UserRole.User]: { text: 'User', status: 'Success' },
        [UserRole.Viewer]: { text: 'Viewer', status: 'Default' },
      },
      render: (_: any, record: UserData) => (
        <Tag color={getRoleColor(record.role)}>
          {record.role.charAt(0).toUpperCase() + record.role.slice(1)}
        </Tag>
      ),
    },
    {
      title: 'Phone',
      dataIndex: 'phoneNumber',
      key: 'phoneNumber',
      render: (_: any, record: UserData) => record.phoneNumber || '-',
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
      render: (_: any, record: UserData) => record.email || '-',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      valueType: 'select',
      valueEnum: {
        true: { text: 'Active', status: 'Success' },
        false: { text: 'Inactive', status: 'Error' },
      },
      render: (_: any, record: UserData) => (
        <Tag color={record.status ? 'success' : 'error'}>
          {record.status ? 'Active' : 'Inactive'}
        </Tag>
      ),
    },
    {
      title: 'Created',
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
      title: 'Actions',
      key: 'actions',
      valueType: 'option',
      render: (_: any, record: UserData) => (
        <Space size="small">
          {/* Copy Invite Link */}
          {record.invitationLink && (
            <Tooltip title="Copy Invite Link">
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
            <Tooltip title="Regenerate Invite Link">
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
          <Tooltip title="View Details">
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
            <Tooltip title="Edit User">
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
              title={`${record.status ? 'Deactivate' : 'Activate'} user?`}
              description={`Are you sure you want to ${
                record.status ? 'deactivate' : 'activate'
              } this user?`}
              onConfirm={() => handleToggleUserStatus(record.id, record.status)}
              okText="Yes"
              cancelText="No"
            >
              <Button
                size="small"
                loading={actionLoading === record.id}
                type={record.status ? 'default' : 'primary'}
              >
                {record.status ? 'Deactivate' : 'Activate'}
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

  return (
    <ProContainerWrapper title="User Management">
      <ProTableWrapper<UserData>
        headerTitle="Users"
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
                Invite User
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

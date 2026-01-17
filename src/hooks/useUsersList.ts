import { UserRole } from '@/types/enums';
import { db } from '@/utils/firebase';
import {
  collection,
  DocumentSnapshot,
  endBefore,
  getDocs,
  limit,
  orderBy,
  query,
  startAfter,
  where,
} from 'firebase/firestore';
import usePagination from './usePagination';

export interface UserInfo {
  id: string;
  email: string;
  name: string;
  phoneNumber?: string;
  role: UserRole;
  status: boolean;
  invitedBy?: string;
  createdAt: any;
  invitationLink?: string;
}

interface UserListParams {
  name?: string;
  email?: string;
  role?: string;
  status?: boolean | string;
  phoneNumber?: string;
}

const useUsersList = () => {
  const queryUsersList = async (
    params: UserListParams & {
      pageSize?: number;
      current?: number;
      firstDocument?: DocumentSnapshot;
      lastDocument?: DocumentSnapshot;
      navigation?: 'next' | 'prev';
    },
  ) => {
    try {
      let q = query(collection(db, 'users'), orderBy('createdAt', 'desc'));

      // Apply filters
      if (params.email) {
        const emailLower = params.email.toLowerCase();
        q = query(
          q,
          where('email_lower', '>=', emailLower),
          where('email_lower', '<=', emailLower + '\uf8ff'),
        );
      }
      if (params.role) {
        q = query(q, where('role', '==', params.role));
      }
      if (params.status !== undefined) {
        let statusFilter: boolean;
        if (typeof params.status === 'string') {
          statusFilter = params.status === 'true';
        } else {
          statusFilter = params.status;
        }
        q = query(q, where('status', '==', statusFilter));
      }
      if (params.name) {
        const nameLower = params.name.toLowerCase();
        q = query(
          q,
          where('name_lower', '>=', nameLower),
          where('name_lower', '<=', nameLower + '\uf8ff'),
        );
      }
      if (params.phoneNumber) {
        q = query(
          q,
          where('phoneNumber', '>=', params.phoneNumber),
          where('phoneNumber', '<=', params.phoneNumber + '\uf8ff'),
        );
      }

      // Apply pagination cursors
      if (params.navigation === 'next' && params.lastDocument) {
        q = query(q, startAfter(params.lastDocument));
      } else if (params.navigation === 'prev' && params.firstDocument) {
        q = query(q, endBefore(params.firstDocument));
        // For prev navigation, we need to re-fetch in reverse and then reverse the list
        q = query(q, orderBy('createdAt', 'asc'));
      }

      q = query(q, limit(params.pageSize || 10));

      const querySnapshot = await getDocs(q);
      let users: UserInfo[] = [];
      const docSnapshots: DocumentSnapshot[] = [];

      querySnapshot.forEach((doc) => {
        const data = doc.data();
        users.push({
          id: doc.id,
          email: data.email,
          name: data.name,
          phoneNumber: data.phoneNumber,
          role: data.role as UserRole,
          status: data.status,
          invitedBy: data.invitedBy,
          createdAt: data.createdAt?.toDate?.() || data.createdAt,
          invitationLink: data.invitationLink,
        });
        docSnapshots.push(doc);
      });

      // Reverse for prev navigation
      if (params.navigation === 'prev') {
        users = users.reverse();
        docSnapshots.reverse();
      }

      const firstVisible =
        docSnapshots.length > 0 ? docSnapshots[0] : undefined;
      const lastVisible =
        docSnapshots.length > 0
          ? docSnapshots[docSnapshots.length - 1]
          : undefined;

      return {
        list: users,
        firstDocument: firstVisible,
        lastDocument: lastVisible,
        current: params.current || 1,
        pageSize: params.pageSize || 10,
        total: 0, // Total will be fetched by countFn
        success: true,
      };
    } catch (error) {
      console.error('Error fetching users:', error);
      return {
        list: [],
        total: 0,
        success: false,
        current: params.current || 1,
        pageSize: params.pageSize || 10,
      };
    }
  };

  const countUsersList = async (params: UserListParams) => {
    try {
      let q = query(collection(db, 'users'));

      if (params.email) {
        const emailLower = params.email.toLowerCase();
        q = query(
          q,
          where('email_lower', '>=', emailLower),
          where('email_lower', '<=', emailLower + '\uf8ff'),
        );
      }
      if (params.role) {
        q = query(q, where('role', '==', params.role));
      }
      if (params.status !== undefined) {
        let statusFilter: boolean;
        if (typeof params.status === 'string') {
          statusFilter = params.status === 'true';
        } else {
          statusFilter = params.status;
        }
        q = query(q, where('status', '==', statusFilter));
      }
      if (params.name) {
        const nameLower = params.name.toLowerCase();
        q = query(
          q,
          where('name_lower', '>=', nameLower),
          where('name_lower', '<=', nameLower + '\uf8ff'),
        );
      }

      const querySnapshot = await getDocs(q);
      return { total: querySnapshot.size };
    } catch (error) {
      console.error('Error counting users:', error);
      return { total: 0 };
    }
  };

  const pagination = usePagination<UserListParams, any>({
    defaultPageSize: 10,
    queryFn: queryUsersList,
    countFn: countUsersList,
    extractData: (response) => ({
      list: response.list,
      firstDocument: response.firstDocument,
      lastDocument: response.lastDocument,
      current: response.current,
      pageSize: response.pageSize,
    }),
    transformParams: (params, paginationInfo) => {
      return {
        ...params,
        ...paginationInfo,
      };
    },
  });

  return {
    ...pagination,
    fetchUsersList: pagination.fetchList,
  };
};

export default useUsersList;

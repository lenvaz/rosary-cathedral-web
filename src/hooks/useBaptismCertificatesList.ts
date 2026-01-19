import { BaptismCertificate } from '@/types/certificate';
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

interface BaptismCertificateListParams {
  baptismNo?: number;
  name?: string;
  surname?: string;
  baptismYear?: number;
}

const useBaptismCertificatesList = () => {
  const queryBaptismCertificatesList = async (
    params: BaptismCertificateListParams & {
      pageSize?: number;
      current?: number;
      firstDocument?: DocumentSnapshot;
      lastDocument?: DocumentSnapshot;
      navigation?: 'next' | 'prev';
    },
  ) => {
    try {
      let q = query(
        collection(db, 'baptism-certificates'),
        orderBy('createdAt', 'desc'),
      );

      // Apply filters
      if (params.baptismNo) {
        q = query(q, where('baptismNo', '==', params.baptismNo));
      }
      if (params.baptismYear) {
        q = query(q, where('baptismYear', '==', params.baptismYear));
      }
      if (params.name) {
        const nameLower = params.name.toLowerCase();
        q = query(
          q,
          where('name_lower', '>=', nameLower),
          where('name_lower', '<=', nameLower + '\uf8ff'),
        );
      }
      if (params.surname) {
        const surnameLower = params.surname.toLowerCase();
        q = query(
          q,
          where('surname_lower', '>=', surnameLower),
          where('surname_lower', '<=', surnameLower + '\uf8ff'),
        );
      }

      // Apply pagination cursors
      if (params.navigation === 'next' && params.lastDocument) {
        q = query(q, startAfter(params.lastDocument));
      } else if (params.navigation === 'prev' && params.firstDocument) {
        q = query(q, endBefore(params.firstDocument));
        q = query(q, orderBy('createdAt', 'asc'));
      }

      q = query(q, limit(params.pageSize || 10));

      const querySnapshot = await getDocs(q);
      let certificates: BaptismCertificate[] = [];
      const docSnapshots: DocumentSnapshot[] = [];

      querySnapshot.forEach((doc) => {
        const data = doc.data();
        certificates.push({
          id: doc.id,
          ...data,
        } as BaptismCertificate);
        docSnapshots.push(doc);
      });

      // Reverse for prev navigation
      if (params.navigation === 'prev') {
        certificates = certificates.reverse();
        docSnapshots.reverse();
      }

      const firstVisible =
        docSnapshots.length > 0 ? docSnapshots[0] : undefined;
      const lastVisible =
        docSnapshots.length > 0
          ? docSnapshots[docSnapshots.length - 1]
          : undefined;

      return {
        list: certificates,
        firstDocument: firstVisible,
        lastDocument: lastVisible,
        current: params.current || 1,
        pageSize: params.pageSize || 10,
        total: 0,
        success: true,
      };
    } catch (error) {
      console.error('Error fetching baptism certificates:', error);
      return {
        list: [],
        total: 0,
        success: false,
        current: params.current || 1,
        pageSize: params.pageSize || 10,
      };
    }
  };

  const countBaptismCertificatesList = async (
    params: BaptismCertificateListParams,
  ) => {
    try {
      let q = query(collection(db, 'baptism-certificates'));

      if (params.baptismNo) {
        q = query(q, where('baptismNo', '==', params.baptismNo));
      }
      if (params.baptismYear) {
        q = query(q, where('baptismYear', '==', params.baptismYear));
      }
      if (params.name) {
        const nameLower = params.name.toLowerCase();
        q = query(
          q,
          where('name_lower', '>=', nameLower),
          where('name_lower', '<=', nameLower + '\uf8ff'),
        );
      }
      if (params.surname) {
        const surnameLower = params.surname.toLowerCase();
        q = query(
          q,
          where('surname_lower', '>=', surnameLower),
          where('surname_lower', '<=', surnameLower + '\uf8ff'),
        );
      }

      const querySnapshot = await getDocs(q);
      return { total: querySnapshot.size };
    } catch (error) {
      console.error('Error counting baptism certificates:', error);
      return { total: 0 };
    }
  };

  const pagination = usePagination<BaptismCertificateListParams, any>({
    defaultPageSize: 10,
    queryFn: queryBaptismCertificatesList,
    countFn: countBaptismCertificatesList,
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
    fetchBaptismCertificatesList: pagination.fetchList,
  };
};

export default useBaptismCertificatesList;

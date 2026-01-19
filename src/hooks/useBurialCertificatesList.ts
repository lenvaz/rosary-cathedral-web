import { BurialCertificate } from '@/types/certificate';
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

interface BurialCertificateListParams {
  registerNumber?: string;
  name?: string;
  surname?: string;
  burialYear?: number;
}

const useBurialCertificatesList = () => {
  const queryBurialCertificatesList = async (
    params: BurialCertificateListParams & {
      pageSize?: number;
      current?: number;
      firstDocument?: DocumentSnapshot;
      lastDocument?: DocumentSnapshot;
      navigation?: 'next' | 'prev';
    },
  ) => {
    try {
      let q = query(
        collection(db, 'burial-certificates'),
        orderBy('createdAt', 'desc'),
      );

      // Apply filters
      if (params.registerNumber) {
        const regNoLower = params.registerNumber.toLowerCase();
        q = query(
          q,
          where('registerNumber_lower', '>=', regNoLower),
          where('registerNumber_lower', '<=', regNoLower + '\uf8ff'),
        );
      }
      if (params.burialYear) {
        q = query(q, where('burialYear', '==', params.burialYear));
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
      let certificates: BurialCertificate[] = [];
      const docSnapshots: DocumentSnapshot[] = [];

      querySnapshot.forEach((doc) => {
        const data = doc.data();
        certificates.push({
          id: doc.id,
          ...data,
        } as BurialCertificate);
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
      console.error('Error fetching burial certificates:', error);
      return {
        list: [],
        total: 0,
        success: false,
        current: params.current || 1,
        pageSize: params.pageSize || 10,
      };
    }
  };

  const countBurialCertificatesList = async (
    params: BurialCertificateListParams,
  ) => {
    try {
      let q = query(collection(db, 'burial-certificates'));

      if (params.registerNumber) {
        const regNoLower = params.registerNumber.toLowerCase();
        q = query(
          q,
          where('registerNumber_lower', '>=', regNoLower),
          where('registerNumber_lower', '<=', regNoLower + '\uf8ff'),
        );
      }
      if (params.burialYear) {
        q = query(q, where('burialYear', '==', params.burialYear));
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
      console.error('Error counting burial certificates:', error);
      return { total: 0 };
    }
  };

  const pagination = usePagination<BurialCertificateListParams, any>({
    defaultPageSize: 10,
    queryFn: queryBurialCertificatesList,
    countFn: countBurialCertificatesList,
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
    fetchBurialCertificatesList: pagination.fetchList,
  };
};

export default useBurialCertificatesList;

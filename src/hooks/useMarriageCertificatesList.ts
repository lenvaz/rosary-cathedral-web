import { MarriageCertificate } from '@/types/certificate';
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

interface MarriageCertificateListParams {
  registrationNumber?: string;
  bridegroomName?: string;
  brideName?: string;
  yearOfMarriageRegistration?: number;
}

const useMarriageCertificatesList = () => {
  const queryMarriageCertificatesList = async (
    params: MarriageCertificateListParams & {
      pageSize?: number;
      current?: number;
      firstDocument?: DocumentSnapshot;
      lastDocument?: DocumentSnapshot;
      navigation?: 'next' | 'prev';
    },
  ) => {
    try {
      let q = query(
        collection(db, 'marriage-certificates'),
        orderBy('createdAt', 'desc'),
      );

      // Apply filters
      if (params.registrationNumber) {
        const regNoLower = params.registrationNumber.toLowerCase();
        q = query(
          q,
          where('registrationNumber_lower', '>=', regNoLower),
          where('registrationNumber_lower', '<=', regNoLower + '\uf8ff'),
        );
      }
      if (params.yearOfMarriageRegistration) {
        q = query(
          q,
          where(
            'yearOfMarriageRegistration',
            '==',
            params.yearOfMarriageRegistration,
          ),
        );
      }
      if (params.bridegroomName) {
        const nameLower = params.bridegroomName.toLowerCase();
        q = query(
          q,
          where('bridegroomName_lower', '>=', nameLower),
          where('bridegroomName_lower', '<=', nameLower + '\uf8ff'),
        );
      }
      if (params.brideName) {
        const nameLower = params.brideName.toLowerCase();
        q = query(
          q,
          where('brideName_lower', '>=', nameLower),
          where('brideName_lower', '<=', nameLower + '\uf8ff'),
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
      let certificates: MarriageCertificate[] = [];
      const docSnapshots: DocumentSnapshot[] = [];

      querySnapshot.forEach((doc) => {
        const data = doc.data();
        certificates.push({
          id: doc.id,
          ...data,
        } as MarriageCertificate);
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
      console.error('Error fetching marriage certificates:', error);
      return {
        list: [],
        total: 0,
        success: false,
        current: params.current || 1,
        pageSize: params.pageSize || 10,
      };
    }
  };

  const countMarriageCertificatesList = async (
    params: MarriageCertificateListParams,
  ) => {
    try {
      let q = query(collection(db, 'marriage-certificates'));

      if (params.registrationNumber) {
        const regNoLower = params.registrationNumber.toLowerCase();
        q = query(
          q,
          where('registrationNumber_lower', '>=', regNoLower),
          where('registrationNumber_lower', '<=', regNoLower + '\uf8ff'),
        );
      }
      if (params.yearOfMarriageRegistration) {
        q = query(
          q,
          where(
            'yearOfMarriageRegistration',
            '==',
            params.yearOfMarriageRegistration,
          ),
        );
      }
      if (params.bridegroomName) {
        const nameLower = params.bridegroomName.toLowerCase();
        q = query(
          q,
          where('bridegroomName_lower', '>=', nameLower),
          where('bridegroomName_lower', '<=', nameLower + '\uf8ff'),
        );
      }
      if (params.brideName) {
        const nameLower = params.brideName.toLowerCase();
        q = query(
          q,
          where('brideName_lower', '>=', nameLower),
          where('brideName_lower', '<=', nameLower + '\uf8ff'),
        );
      }

      const querySnapshot = await getDocs(q);
      return { total: querySnapshot.size };
    } catch (error) {
      console.error('Error counting marriage certificates:', error);
      return { total: 0 };
    }
  };

  const pagination = usePagination<MarriageCertificateListParams, any>({
    defaultPageSize: 10,
    queryFn: queryMarriageCertificatesList,
    countFn: countMarriageCertificatesList,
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
    fetchMarriageCertificatesList: pagination.fetchList,
  };
};

export default useMarriageCertificatesList;

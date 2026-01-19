import { ParishRegistration } from '@/types/certificate';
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

interface ParishRegistrationListParams {
  formNo?: string;
  area?: string;
  headOfFamilyName?: string;
}

const useParishRegistrationsList = () => {
  const queryParishRegistrationsList = async (
    params: ParishRegistrationListParams & {
      pageSize?: number;
      current?: number;
      firstDocument?: DocumentSnapshot;
      lastDocument?: DocumentSnapshot;
      navigation?: 'next' | 'prev';
    },
  ) => {
    try {
      let q = query(
        collection(db, 'parish-registrations'),
        orderBy('createdAt', 'desc'),
      );

      // Apply filters
      if (params.formNo) {
        const formNoLower = params.formNo.toLowerCase();
        q = query(
          q,
          where('formNo_lower', '>=', formNoLower),
          where('formNo_lower', '<=', formNoLower + '\uf8ff'),
        );
      }
      if (params.area) {
        const areaLower = params.area.toLowerCase();
        q = query(
          q,
          where('generalInfo.area_lower', '>=', areaLower),
          where('generalInfo.area_lower', '<=', areaLower + '\uf8ff'),
        );
      }
      if (params.headOfFamilyName) {
        const nameLower = params.headOfFamilyName.toLowerCase();
        q = query(
          q,
          where('headOfFamily.firstName_lower', '>=', nameLower),
          where('headOfFamily.firstName_lower', '<=', nameLower + '\uf8ff'),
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
      let registrations: ParishRegistration[] = [];
      const docSnapshots: DocumentSnapshot[] = [];

      querySnapshot.forEach((doc) => {
        const data = doc.data();
        registrations.push({
          id: doc.id,
          ...data,
        } as ParishRegistration);
        docSnapshots.push(doc);
      });

      // Reverse for prev navigation
      if (params.navigation === 'prev') {
        registrations = registrations.reverse();
        docSnapshots.reverse();
      }

      const firstVisible =
        docSnapshots.length > 0 ? docSnapshots[0] : undefined;
      const lastVisible =
        docSnapshots.length > 0
          ? docSnapshots[docSnapshots.length - 1]
          : undefined;

      return {
        list: registrations,
        firstDocument: firstVisible,
        lastDocument: lastVisible,
        current: params.current || 1,
        pageSize: params.pageSize || 10,
        total: 0,
        success: true,
      };
    } catch (error) {
      console.error('Error fetching parish registrations:', error);
      return {
        list: [],
        total: 0,
        success: false,
        current: params.current || 1,
        pageSize: params.pageSize || 10,
      };
    }
  };

  const countParishRegistrationsList = async (
    params: ParishRegistrationListParams,
  ) => {
    try {
      let q = query(collection(db, 'parish-registrations'));

      if (params.formNo) {
        const formNoLower = params.formNo.toLowerCase();
        q = query(
          q,
          where('formNo_lower', '>=', formNoLower),
          where('formNo_lower', '<=', formNoLower + '\uf8ff'),
        );
      }
      if (params.area) {
        const areaLower = params.area.toLowerCase();
        q = query(
          q,
          where('generalInfo.area_lower', '>=', areaLower),
          where('generalInfo.area_lower', '<=', areaLower + '\uf8ff'),
        );
      }
      if (params.headOfFamilyName) {
        const nameLower = params.headOfFamilyName.toLowerCase();
        q = query(
          q,
          where('headOfFamily.firstName_lower', '>=', nameLower),
          where('headOfFamily.firstName_lower', '<=', nameLower + '\uf8ff'),
        );
      }

      const querySnapshot = await getDocs(q);
      return { total: querySnapshot.size };
    } catch (error) {
      console.error('Error counting parish registrations:', error);
      return { total: 0 };
    }
  };

  const pagination = usePagination<ParishRegistrationListParams, any>({
    defaultPageSize: 10,
    queryFn: queryParishRegistrationsList,
    countFn: countParishRegistrationsList,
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
    fetchParishRegistrationsList: pagination.fetchList,
  };
};

export default useParishRegistrationsList;

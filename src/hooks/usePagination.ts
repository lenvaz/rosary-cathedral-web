import { isEqual, omit } from 'lodash';
import { useRef, useState } from 'react';

export interface PaginationState<T = any> {
  current: number;
  pageSize: number;
  total: number;
  list: T[];
  firstDocument?: string;
  lastDocument?: string;
  loading: boolean;
}

export interface PaginationConfig<TParams = any, TResponse = any> {
  defaultPageSize?: number;
  queryFn: (params: TParams) => Promise<TResponse>;
  countFn?: (params: TParams) => Promise<{ total: number }>;
  extractData: (response: TResponse) => {
    list: any[];
    firstDocument?: string;
    lastDocument?: string;
    current: number;
    pageSize: number;
  };
  transformParams?: (
    params: any,
    paginationInfo: {
      current: number;
      pageSize: number;
      firstDocument?: string;
      lastDocument?: string;
      navigation?: 'next' | 'prev';
    },
  ) => TParams;
}

const usePagination = <TParams = any, TResponse = any>(
  config: PaginationConfig<TParams, TResponse>,
) => {
  const {
    defaultPageSize = 10,
    queryFn,
    countFn,
    extractData,
    transformParams,
  } = config;

  const [firstDocument, setFirstDocument] = useState<string>();
  const [lastDocument, setLastDocument] = useState<string>();
  const [pageSize] = useState<number>(defaultPageSize);
  const [current, setCurrent] = useState<number>(1);
  const [total, setTotal] = useState<number>(0);
  const [list, setList] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<any>(null);

  const listParams = useRef<any>(undefined);
  const prevCurrent = useRef<number>(1);

  const fetchList = async (params: any) => {
    try {
      setLoading(true);
      setError(null);

      const targetCurrent = params?.current || 1;
      let navigation: 'next' | 'prev' | undefined;

      // Determine navigation direction
      if (targetCurrent === 1) {
        setFirstDocument(undefined);
        setLastDocument(undefined);
        navigation = undefined;
      } else {
        if (prevCurrent.current < targetCurrent) {
          navigation = 'next';
        } else if (prevCurrent.current > targetCurrent) {
          navigation = 'prev';
        }
      }

      // Prepare pagination info
      const paginationInfo = {
        current: targetCurrent,
        pageSize,
        firstDocument: targetCurrent === 1 ? undefined : firstDocument,
        lastDocument: targetCurrent === 1 ? undefined : lastDocument,
        navigation,
      };

      // Transform params if transformer is provided
      const finalParams = transformParams
        ? transformParams(params, paginationInfo)
        : { ...params, ...paginationInfo };

      const response = await queryFn(finalParams);
      const data = extractData(response);

      // Handle total count
      let totalCount = total;
      if (countFn) {
        const paramsWithoutCursor = omit(params, [
          'pageCursor',
          'pageSize',
          'current',
          'firstDocument',
          'lastDocument',
          'navigation',
        ]);

        if (!isEqual(listParams.current, paramsWithoutCursor)) {
          listParams.current = paramsWithoutCursor;
          const countResponse = await countFn(params);
          totalCount = countResponse.total;
        }
      }

      // Update state
      setList(data.list || []);
      setFirstDocument(data.firstDocument);
      setLastDocument(data.lastDocument);
      setCurrent(targetCurrent);
      setTotal(totalCount);
      prevCurrent.current = targetCurrent;

      return {
        ...data,
        total: totalCount,
      };
    } catch (err) {
      setError(err);
      console.error('Pagination fetch error:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const state: PaginationState = {
    current,
    pageSize,
    total,
    list,
    firstDocument,
    lastDocument,
    loading,
  };

  return {
    ...state,
    error,
    fetchList,
    resetPagination: () => {
      setCurrent(1);
      setFirstDocument(undefined);
      setLastDocument(undefined);
      setList([]);
      setTotal(0);
      prevCurrent.current = 1;
      listParams.current = undefined;
    },
  };
};

export default usePagination;

import { ProTable, type ProTableProps } from '@ant-design/pro-components';
import { getLocale, useIntl } from '@umijs/max';
import type { TableLocale } from 'antd/es/table/interface';
import { useMemo } from 'react';

const ProTableWrapper = <T extends Record<string, any>>(
  props: ProTableProps<T, any>,
) => {
  const intl = useIntl();
  const currentLocale = getLocale();

  const tableLocale: TableLocale | undefined = useMemo(() => {
    // We only override table-level strings that AntD Table uses directly.
    // ProTable/ProForm strings (Search/Reset, ToolBar, etc) are handled via ProConfigProvider intl.
    if (currentLocale === 'gu-IN') {
      return {
        filterTitle: intl.formatMessage({ id: 'antd.table.filterTitle' }),
        filterConfirm: intl.formatMessage({ id: 'antd.table.filterConfirm' }),
        filterReset: intl.formatMessage({ id: 'antd.table.filterReset' }),
        filterEmptyText: intl.formatMessage({
          id: 'antd.table.filterEmptyText',
        }),
        filterCheckAll: intl.formatMessage({ id: 'antd.table.filterCheckAll' }),
        filterSearchPlaceholder: intl.formatMessage({
          id: 'antd.table.filterSearchPlaceholder',
        }),
        emptyText: intl.formatMessage({ id: 'antd.table.emptyText' }),
        selectAll: intl.formatMessage({ id: 'antd.table.selectAll' }),
        selectNone: intl.formatMessage({ id: 'antd.table.selectNone' }),
        selectInvert: intl.formatMessage({ id: 'antd.table.selectInvert' }),
        selectionAll: intl.formatMessage({ id: 'antd.table.selectionAll' }),
        sortTitle: intl.formatMessage({ id: 'antd.table.sortTitle' }),
        expand: intl.formatMessage({ id: 'antd.table.expand' }),
        collapse: intl.formatMessage({ id: 'antd.table.collapse' }),
        triggerDesc: intl.formatMessage({ id: 'antd.table.triggerDesc' }),
        triggerAsc: intl.formatMessage({ id: 'antd.table.triggerAsc' }),
        cancelSort: intl.formatMessage({ id: 'antd.table.cancelSort' }),
      };
    }

    // For en-US we can just let AntD defaults handle it; return undefined.
    return undefined;
  }, [currentLocale, intl]);

  return (
    <ProTable<T>
      {...props}
      locale={tableLocale ?? props.locale}
      cardProps={{
        bodyStyle: {
          marginBottom: 16,
        },
      }}
    />
  );
};

export default ProTableWrapper;

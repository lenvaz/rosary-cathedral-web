import { ProTable, ProTableProps } from '@ant-design/pro-components';

const ProTableWrapper = <T extends Record<string, any>>(
  props: ProTableProps<T, any>,
) => {
  return (
    <ProTable<T>
      {...props}
      cardProps={{
        bodyStyle: {
          padding: 0,
          marginBottom: 16,
        },
      }}
    />
  );
};

export default ProTableWrapper;

import { Typography } from 'antd';

export const PaginationActionItemRenderer = (
  _: number,
  type: 'next' | 'prev' | 'page' | 'jump-prev' | 'jump-next',
) => {
  if (type === 'prev') {
    return (
      <Typography.Text style={{ padding: '0 15px' }}>Previous</Typography.Text>
    );
  }
  if (type === 'next') {
    return (
      <Typography.Text style={{ padding: '0 15px' }}>Next</Typography.Text>
    );
  }
  return null;
};

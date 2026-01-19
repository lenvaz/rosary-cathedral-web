import type { FormItemProps } from 'antd';
import { DatePicker, Form } from 'antd';
import type { DatePickerProps } from 'antd/es/date-picker';
import dayjs, { Dayjs } from 'dayjs';
import React from 'react';

interface DatePickerFormItemProps
  extends Omit<FormItemProps, 'getValueProps' | 'getValueFromEvent'> {
  datePickerProps?: Omit<DatePickerProps, 'value' | 'onChange'>;
  disabled?: boolean;
  format?: string;
}

/**
 * A Form.Item wrapper for DatePicker that stores dates as strings (YYYY-MM-DD format).
 * This eliminates the need for manual dayjs <-> string conversion in form handlers.
 */
const DatePickerFormItem: React.FC<DatePickerFormItemProps> = ({
  datePickerProps,
  disabled,
  format = 'YYYY-MM-DD',
  ...formItemProps
}) => {
  return (
    <Form.Item
      {...formItemProps}
      // Convert string from form store to dayjs for DatePicker display
      getValueProps={(value: string | undefined) => ({
        value: value ? dayjs(value, format) : undefined,
      })}
      // Convert dayjs from DatePicker onChange to string for form store
      getValueFromEvent={(
        _date: Dayjs | null,
        dateString: string | string[],
      ) => {
        return dateString || undefined;
      }}
    >
      <DatePicker
        style={{ width: '100%' }}
        format={format}
        disabled={disabled}
        {...datePickerProps}
      />
    </Form.Item>
  );
};

export default DatePickerFormItem;

import React from 'react';
import { Input } from 'antd';


/**
 * Mask: XXXXX or XXXXX-XXXX (US ZIP / ZIP+4)
 * Validation pattern в Form.Item: /^\d{5}(-\d{4})?$/
 */
const formatZip = (raw) => {
  const digits = raw.replace(/\D/g, '').slice(0, 9);
  const len = digits.length;

  if (len === 0) return '';
  if (len <= 5) return digits;
  return `${digits.slice(0, 5)}-${digits.slice(5)}`;
};

export const ZipInput = ({
                                                    value = '',
                                                    onChange,
                                                    ...rest
                                                  }) => {
  const handleChange = (e) => {
    onChange?.(formatZip(e.target.value));
  };

  return (
    <Input
      {...rest}
      value={value}
      onChange={handleChange}
      inputMode="numeric"
      autoComplete="postal-code"
    />
  );
};
import React from 'react';
import { Input } from 'antd';

/**
 * Mask: (XXX)XXX-XXXX
 * Validation pattern Form.Item: /^\(\d{3}\)\d{3}-\d{4}$/
 */
const formatPhone = (raw) => {
  const digits = raw.replace(/\D/g, '').slice(0, 10);
  const len = digits.length;

  if (len === 0) return '';
  if (len <= 3) return `(${digits}`;
  if (len <= 6) return `(${digits.slice(0, 3)})${digits.slice(3)}`;
  return `(${digits.slice(0, 3)})${digits.slice(3, 6)}-${digits.slice(6)}`;
};

export const PhoneInput = ({
                                                        value = '',
                                                        onChange,
                                                        ...rest
                                                      }) => {
  const handleChange = (e) => {
    onChange?.(formatPhone(e.target.value));
  };

  return (
    <Input
      {...rest}
      value={value}
      onChange={handleChange}
      inputMode="numeric"
      autoComplete="tel"
    />
  );
};
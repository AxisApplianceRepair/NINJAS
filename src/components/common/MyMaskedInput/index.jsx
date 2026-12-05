import React from 'react';
import { Input } from 'antd';
import { IMaskInput } from 'react-imask';

export const MaskedInput = React.forwardRef(({ mask, value, onChange, ...rest }, ref) => {
  return (
    <IMaskInput
      mask={mask}
      value={value ?? ''}
      unmask={false}
      lazy={true}
      onAccept={(val) => onChange?.(val)}
      inputRef={ref}
      render={(innerRef, props) => <Input {...rest} {...props} ref={innerRef} />}
    />
  );
});
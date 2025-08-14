import React, { useState } from 'react';
import type { InputProps } from '../../types/input';
import s from './input.module.scss';
import eyeIcon from '../../assets/eye.svg';
import eyeClose from '../../assets/eye-close.svg';
import close from '../../assets/close.svg';

export const Input: React.FC<InputProps> = ({
  type = 'text',
  value,
  onChange,
  clearable = false,
  placeholder,
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const actualType = type === 'password' && isPasswordVisible ? 'text' : type;

  return (
    <div className={s.input__wrapper}>
      <input
        className={s.input__field}
        type={actualType}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />

      {type === 'password' && (
        <button
          type="button"
          className={`${s.input__button}`}
          onClick={() => setIsPasswordVisible((prev) => !prev)}
        >
          <img
            className={`${s.input__image}`}
            src={isPasswordVisible ? eyeIcon : eyeClose}
            alt={isPasswordVisible ? 'Hide password' : 'Show password'}
          />
        </button>
      )}

      {type !== 'password' && clearable && value && (
        <button type="button" className={`${s.input__button} `} onClick={() => onChange('')}>
          <img
            className={`${s.input__image}`}
            src={close}
            alt={'Delete text'}
          />
        </button>
      )}
    </div>
  );
};

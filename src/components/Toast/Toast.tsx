import React, { useEffect, useState, useCallback } from 'react';
import s from './toast.module.scss';
import type { ToastProps } from '../../types/toast';
import close from '../../assets/close.svg';

export const Toast: React.FC<ToastProps> = ({
  id,
  type = 'info',
  message,
  duration = 3000,
  onClose,
}) => {
  const [visible, setVisible] = useState(true);

  const handleClose = useCallback(() => {
    setVisible(false);
    setTimeout(() => {
      onClose?.(id);
    }, 300);
  }, [id, onClose]);

  useEffect(() => {
    const timer = setTimeout(() => {
      handleClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, handleClose]);

  return (
    <div className={`${s.toast} ${s[type]} ${visible ? s['toast--show'] : s['toast--hide']}`}>
      <span>{message}</span>
      <button className={`${s.toast__button}`} onClick={handleClose}>
        <img className={`${s.toast__image}`} src={close} alt={'Delete text'} />
      </button>
    </div>
  );
};

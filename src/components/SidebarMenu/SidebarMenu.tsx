import React, { useState } from 'react';
import s from './SidebarMenu.module.scss';
import type { SidebarItem } from '../../types/sidebarMenu';

export interface SidebarMenuProps {
  items: SidebarItem[];
  isOpen: boolean;
  onClose: () => void;
}

export const SidebarMenu: React.FC<SidebarMenuProps> = ({ items, isOpen, onClose }) => {
  const [openSubmenus, setOpenSubmenus] = useState<Record<string, boolean>>({});

  const toggleSubmenu = (id: string) => {
    setOpenSubmenus((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      <div
        className={`${s.sidebar} ${isOpen ? s['sidebar--open'] : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <ul className={s.sidebar__list}>
          {items.map((item) => (
            <li key={item.id} className={s.sidebar__item}>
              <div
                className={s.sidebar__itemHeader}
                onClick={() => item.subItems && toggleSubmenu(item.id)}
              >
                {item.name}
                {item.subItems && (
                  <span className={s.sidebar__toggle}>{openSubmenus[item.id] ? '-' : '+'}</span>
                )}
              </div>
              {item.subItems && openSubmenus[item.id] && (
                <ul className={s.sidebar__sublist}>
                  {item.subItems.map((sub) => (
                    <li key={sub.id} className={s.sidebar__subitem}>
                      {sub.name}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>

      {isOpen && <div className={s.sidebar__backdrop} onClick={onClose} />}
    </>
  );
};

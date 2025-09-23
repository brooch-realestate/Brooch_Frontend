import React from 'react';
import { BUTTON_STYLES } from '../../types/colors';

interface BroochButtonProps {
  variant: keyof typeof BUTTON_STYLES;
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export const BroochButton: React.FC<BroochButtonProps> = ({
  variant,
  children,
  onClick,
  className = ''
}) => {
  return (
    <button
      onClick={onClick}
      className={`${BUTTON_STYLES[variant]} px-6 py-3 rounded-lg font-medium transition-colors ${className}`}
    >
      {children}
    </button>
  );
};

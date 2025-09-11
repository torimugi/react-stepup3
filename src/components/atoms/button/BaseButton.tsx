import type { ComponentPropsWithoutRef, FC } from 'react';

type BaseButtonProps = ComponentPropsWithoutRef<'button'>;

const BaseButton: FC<BaseButtonProps> = ({ children, className = '', ...props }) => {
  return (
    <button 
      className={`px-4 py-2 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default BaseButton;
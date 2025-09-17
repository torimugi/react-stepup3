import type { ComponentPropsWithoutRef, FC } from 'react';
import BaseButton from './BaseButton';

// 'button'タグが持つ全ての属性をpropsとして受け取れるように型を定義
type SecondaryButtonProps = ComponentPropsWithoutRef<'button'>;

const SecondaryButton: FC<SecondaryButtonProps> = ({ children, onClick, ...props }) => {
  return (
    <BaseButton onClick={onClick} {...props} className="bg-emerald-500 text-white hover:bg-emerald-600 rounded-xl">
      {children}
    </BaseButton>
  );
};

export default SecondaryButton;
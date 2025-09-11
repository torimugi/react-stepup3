import type { ComponentPropsWithoutRef, FC } from 'react';
import BaseButton from './BaseButton';

// 'button'タグが持つ全ての属性をpropsとして受け取れるように型を定義
type PrimaryButtonProps = ComponentPropsWithoutRef<'button'>;

const PrimaryButton: FC<PrimaryButtonProps> = ({ children, ...props }) => {
  return (
    
    <BaseButton {...props} className="bg-blue-500 px-4 py-2 text-white hover:bg-blue-600 rounded-xl">
      {children}
    </BaseButton>
  );
};

export default PrimaryButton;
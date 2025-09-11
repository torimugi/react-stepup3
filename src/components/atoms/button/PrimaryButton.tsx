import type { ComponentPropsWithoutRef, FC } from 'react';

// 'button'タグが持つ全ての属性をpropsとして受け取れるように型を定義
type PrimaryButtonProps = ComponentPropsWithoutRef<'button'>;

const PrimaryButton: FC<PrimaryButtonProps> = ({ children, ...props }) => {
  return (
    <button {...props}>
      {children}
    </button>
  );
};

export default PrimaryButton;
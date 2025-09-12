import type { InputHTMLAttributes } from 'react';

const Input = ({ placeholder = '', ...props }: InputHTMLAttributes<HTMLInputElement>) => (
  <input type="text" placeholder={placeholder} {...props} 
  className="rounded-xl border border-gray-300 px-4 py-2"/>
);

export default Input;
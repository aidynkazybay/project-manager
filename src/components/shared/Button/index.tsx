// libraries
import type { ButtonHTMLAttributes, FC, ReactNode } from 'react';
import clsx from 'clsx';

type ButtonProps = {
  children: ReactNode;
  mode?: 'default' | 'small';
  variant?: 'default' | 'outlined';
} & ButtonHTMLAttributes<HTMLButtonElement>;

const Button: FC<ButtonProps> = ({
  children,
  className,
  mode = 'default',
  variant = 'default',
  ...props
}) => {
  const btnMods = {
    'btn--small': mode === 'small',
    'btn--outlined': variant === 'outlined',
  };

  return (
    <button className={clsx('btn', btnMods, className)} {...props}>
      {children}
    </button>
  );
};

export default Button;

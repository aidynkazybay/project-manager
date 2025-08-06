// libraries
import type { FC } from 'react';
import { Link } from 'react-router-dom';
import clsx from 'clsx';
// constants
import { PATHS } from 'constants/routes';
// static
import LogoIcon from 'assets/icons/logo.svg?react';

type LogoProps = {
  className?: string;
};

const Logo: FC<LogoProps> = ({ className }) => (
  <Link className={clsx('logo', className)} to={PATHS.PROJECTS}>
    <LogoIcon />
  </Link>
);

export default Logo;

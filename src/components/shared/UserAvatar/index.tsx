// libraries
import type { FC, ImgHTMLAttributes } from 'react';
import clsx from 'clsx';
// static
import UserImg from 'assets/images/user.png';

type UserAvatarProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'>;

const UserAvatar: FC<UserAvatarProps> = ({ className, ...props }) => (
  <img
    {...props}
    alt="Аватар пользователя"
    className={clsx('user-avatar-img', className)}
    loading="lazy"
    src={UserImg}
  />
);

export default UserAvatar;

// libraries
import { type FC, useCallback } from 'react';
// hooks
import { useImageWithAuth } from 'components/shared/AuthImage/useImageWithAuth';

type AuthImageProps = {
  filename: string;
  alt: string;
  className?: string;
  onClick?: (src: string) => void;
};

const AuthImage: FC<AuthImageProps> = ({
  filename,
  alt,
  className,
  onClick,
}) => {
  const url = useImageWithAuth(filename);

  const handleClick = useCallback(() => {
    onClick?.(url);
  }, [onClick, url]);

  if (!url) {
    return null;
  }

  return (
    <img
      alt={alt}
      className={className}
      loading="lazy"
      onClick={handleClick}
      src={url}
    />
  );
};

export default AuthImage;

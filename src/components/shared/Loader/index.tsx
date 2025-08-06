// libraries
import { type FC } from 'react';
// hooks
import { useBodyScrollLock } from 'hooks/useBodyScrollLock';

const Loader: FC = () => {
  useBodyScrollLock();

  return (
    <div className="loader">
      <div className="loader-spinner" />
    </div>
  );
};

export default Loader;

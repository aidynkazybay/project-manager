// libraries
import { type FC, memo } from 'react';
import clsx from 'clsx';
// components
import Button from 'components/shared/Button';

type PageHeadingProps = {
  buttonText: string;
  className?: string;
  title: string;
  onButtonClick: () => void;
};

const PageHeading: FC<PageHeadingProps> = ({
  buttonText,
  className,
  title,
  onButtonClick,
}) => (
  <div className={clsx('page-heading', className)}>
    <h4 className="page-heading-title">
      {title}
    </h4>

    <Button
      className="page-heading-btn"
      onClick={onButtonClick}
      type="button"
    >
      {buttonText}
    </Button>
  </div>
);

export default memo(PageHeading);

// libraries
import type { FC, MouseEvent } from 'react';
// static
import CloseIcon from 'assets/icons/close.svg?react';
import DownloadIcon from 'assets/icons/download.svg?react';

type ImagePreviewHeaderProps = {
  downloadable?: boolean;
  src: string;
  onClose: () => void;
};

const ImagePreviewHeader: FC<ImagePreviewHeaderProps> = ({
  src,
  onClose,
  downloadable,
}) => {
  const handleClickStopPropagation = (e: MouseEvent<HTMLElement>) => e.stopPropagation();

  const renderDownloadButton = () => {
    if (!downloadable) {
      return null;
    }

    return (
      <a
        className="img-preview-btn"
        download
        href={src}
        onClick={handleClickStopPropagation}
        title="Скачать"
      >
        <DownloadIcon className="img-preview-btn-icon" />
      </a>
    );
  };

  return (
    <header
      className="img-preview-header"
      onClick={handleClickStopPropagation}
    >
      {renderDownloadButton()}

      <button
        className="img-preview-btn"
        onClick={onClose}
        title="Закрыть"
        type="button"
      >
        <CloseIcon className="img-preview-btn-icon" />
      </button>
    </header>
  );
};

export default ImagePreviewHeader;

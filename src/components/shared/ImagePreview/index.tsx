// libraries
import { type FC, type MouseEvent } from 'react';
// components
import ImagePreviewHeader from 'components/shared/ImagePreview/Header';
// hooks
import { useBodyScrollLock } from 'hooks/useBodyScrollLock';

type ImagePreviewProps = {
  downloadable?: boolean;
  src: string;
  onClose: () => void;
};

const ImagePreview: FC<ImagePreviewProps> = ({
  src,
  onClose,
  downloadable,
}) => {
  useBodyScrollLock();

  const handleClickStopPropagation = (e: MouseEvent<HTMLElement>) => e.stopPropagation();

  return (
    <div className="img-preview" onClick={onClose}>
      <ImagePreviewHeader
        downloadable={downloadable}
        onClose={onClose}
        src={src}
      />

      <img
        alt="Предпросмотр"
        className="img-preview-img"
        onClick={handleClickStopPropagation}
        src={src}
      />
    </div>
  );
};

export default ImagePreview;

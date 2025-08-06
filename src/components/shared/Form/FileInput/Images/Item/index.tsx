// libraries
import { type FC, useCallback } from 'react';
// static
import CloseIcon from 'assets/icons/close.svg?react';

type FileInputImagesItemProps = {
  file: File;
  src: string;
  onDelete: (file: File) => void;
  onPreview: (src: string) => void;
};

const FileInputImagesItem: FC<FileInputImagesItemProps> = ({
  file,
  src,
  onDelete,
  onPreview,
}) => {
  const handlePreview = useCallback(() => {
    onPreview(src);
  }, [onPreview, src]);

  const handleDelete = useCallback(() => {
    onDelete(file);
  }, [onDelete, file]);

  return (
    <div className="file-input-img-wrapper">
      <img
        alt={file.name}
        className="file-input-img"
        onClick={handlePreview}
        src={src}
      />

      <button
        className="file-input-img-btn"
        onClick={handleDelete}
        type="button"
      >
        <CloseIcon className="file-input-img-btn-icon" />
      </button>
    </div>
  );
};

export default FileInputImagesItem;

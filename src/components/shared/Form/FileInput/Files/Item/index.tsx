// libraries
import { type FC, useCallback } from 'react';
// static
import CloseIcon from 'assets/icons/close.svg?react';

type FileInputFilesItemProps = {
  file: File;
  onDelete: (file: File) => void;
};

const FileInputFilesItem: FC<FileInputFilesItemProps> = ({ file, onDelete }) => {
  const handleDelete = useCallback(() => {
    onDelete(file);
  }, [file, onDelete]);

  return (
    <li className="file-input-file">
      <span className="file-input-file-name">
        {file.name}
      </span>

      <button
        className="file-input-file-close-btn"
        onClick={handleDelete}
        type="button"
      >
        <CloseIcon className="file-input-file-close-btn-icon" />
      </button>
    </li>
  );
};

export default FileInputFilesItem;

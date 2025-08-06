// libraries
import type { FC } from 'react';
// components
import Button from 'components/shared/Button';
// static
import UploadIcon from 'assets/icons/upload.svg?react';

const FileInputDropzonePlaceholder: FC = () => (
  <div className="file-input-placeholder">
    <UploadIcon className="file-input-placeholder-icon" />

    <span className="file-input-placeholder-text">
      Перетащите файлы
    </span>

    <span className="file-input-placeholder-text">
      или
    </span>

    <Button
      className="file-input-placeholder-btn"
      mode="small"
      type="button"
      variant="outlined"
    >
      Выберите файлы
    </Button>
  </div>
);

export default FileInputDropzonePlaceholder;

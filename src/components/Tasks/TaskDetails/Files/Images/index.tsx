// libraries
import { type FC, memo, useState } from 'react';
// components
import AuthImage from 'components/shared/AuthImage';
import ImagePreview from 'components/shared/ImagePreview';
// static
import DeleteIcon from 'assets/icons/delete.svg?react';
// types
import type { TaskFile } from 'types/task';

type TaskDetailsFilesImagesProps = {
  images: TaskFile[];
  onDelete: (fileId: string) => void;
};

const TaskDetailsFilesImages: FC<TaskDetailsFilesImagesProps> = ({ images, onDelete }) => {
  const [previewSrc, setPreviewSrc] = useState<string | null>(null);

  const handleOpenPreview = (url: string) => setPreviewSrc(url);
  const handleClosePreview = () => setPreviewSrc(null);

  const renderPreview = () => {
    if (!previewSrc) {
      return null;
    }

    return <ImagePreview downloadable onClose={handleClosePreview} src={previewSrc} />;
  };

  return (
    <div className="task-files-imgs">
      {images?.map(({ id, filename, originalName }) => (
        <div key={id} className="task-files-img-wrapper">
          <AuthImage
            alt={originalName}
            className="task-files-img"
            filename={filename}
            onClick={handleOpenPreview}
          />

          <DeleteIcon
            className="task-files-img-delete-icon"
            onClick={() => onDelete(id)}
          />
        </div>
      ))}

      {renderPreview()}
    </div>
  );
};

export default memo(TaskDetailsFilesImages);

// libraries
import { type FC, useEffect, useMemo } from 'react';
// static
import FileInputImagesItem from 'components/shared/Form/FileInput/Images/Item';

type FileInputImagesProps = {
  files: File[];
  onDelete: (file: File) => void;
  onPreview: (src: string) => void;
};

const FileInputImages: FC<FileInputImagesProps> = ({
  files,
  onDelete,
  onPreview,
}) => {
  const filePreviews = useMemo(() => files.map((file) => ({
    file,
    src: URL.createObjectURL(file),
  })), [files]);

  useEffect(() => () => {
    filePreviews.forEach(({ src }) => URL.revokeObjectURL(src));
  }, [filePreviews]);

  return (
    <div className="file-input-imgs">
      {filePreviews.map(({ file, src }) => (
        <FileInputImagesItem
          key={`${file.name}-${file.size}-${Math.random()}`}
          file={file}
          onDelete={onDelete}
          onPreview={onPreview}
          src={src}
        />
      ))}
    </div>
  );
};

export default FileInputImages;

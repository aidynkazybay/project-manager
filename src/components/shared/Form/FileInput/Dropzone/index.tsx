// libraries
import {
  type ChangeEvent, type DragEvent, type FC, useRef,
} from 'react';
import clsx from 'clsx';
// components
import FileInputDropzonePlaceholder from 'components/shared/Form/FileInput/Dropzone/Placeholder';

type FileInputDropzoneProps = {
  id: string;
  accept?: string;
  disabled?: boolean;
  onDropFiles: (files: FileList) => void;
};

const FileInputDropzone: FC<FileInputDropzoneProps> = ({
  id,
  accept,
  disabled,
  onDropFiles,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleOpenFileDialog = () => {
    if (!disabled) {
      inputRef.current?.click();
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (!disabled) {
      onDropFiles(e.dataTransfer.files);
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { files } = e.target;

    if (files) {
      onDropFiles(files);
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => e.preventDefault();

  return (
    <div
      className={clsx('file-input-dropzone', { disabled })}
      onClick={handleOpenFileDialog}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <input
        ref={inputRef}
        accept={accept}
        className="file-input"
        hidden
        id={id}
        multiple
        onChange={handleChange}
        type="file"
      />
      <FileInputDropzonePlaceholder />
    </div>
  );
};

export default FileInputDropzone;

// libraries
import type { FC } from 'react';
// components
import FileInputFilesItem from 'components/shared/Form/FileInput/Files/Item';

type FileInputFilesProps = {
  files: File[];
  onDelete: (file: File) => void;
};

const FileInputFiles: FC<FileInputFilesProps> = ({ files, onDelete }) => (
  <ul className="file-input-files">
    {files.map((file) => (
      <FileInputFilesItem
        key={`${file.name}-${file.size}-${Math.random()}`}
        file={file}
        onDelete={onDelete}
      />
    ))}
  </ul>
);

export default FileInputFiles;

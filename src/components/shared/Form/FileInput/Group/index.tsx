// libraries
import type { FC, ReactNode } from 'react';

type FileInputGroupProps = {
  children: ReactNode;
  title: string;
};

const FileInputGroup: FC<FileInputGroupProps> = ({ children, title }) => (
  <div className="file-input-group">
    <h6 className="file-input-group-title">
      {title}
    </h6>
    {children}
  </div>
);

export default FileInputGroup;

// libraries
import { type FC, memo, type ReactNode } from 'react';

type TaskDetailsFilesGroupProps = {
  children: ReactNode;
  title: string;
};

const TaskDetailsFilesGroup: FC<TaskDetailsFilesGroupProps> = ({ children, title }) => (
  <div className="task-files-group">
    <h5 className="task-files-group-title">{title}</h5>
    {children}
  </div>
);

export default memo(TaskDetailsFilesGroup);

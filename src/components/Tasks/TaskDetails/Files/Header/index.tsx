// libraries
import { type FC, memo } from 'react';
// components
import Button from 'components/shared/Button';

type TaskDetailsFilesHeaderProps = {
  onClick: () => void;
};

const TaskDetailsFilesHeader: FC<TaskDetailsFilesHeaderProps> = ({ onClick }) => (
  <header className="task-files-header">
    <h5 className="task-files-header-title">
      Прикреплённые файлы
    </h5>

    <Button className="task-files-header-btn" onClick={onClick} type="button">
      Добавить файлы
    </Button>
  </header>
);

export default memo(TaskDetailsFilesHeader);

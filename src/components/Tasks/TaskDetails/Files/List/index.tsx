// libraries
import { type FC, memo } from 'react';
// helpers
import { handleErrorToast } from 'helpers/error';
import { downloadBlobUrl } from 'helpers/file';
// static
import DeleteIcon from 'assets/icons/delete.svg?react';
import FileIcon from 'assets/icons/file.svg?react';
// hooks
import { useLazyDownloadTaskFileQuery } from 'store/services/taskFileApi';
// types
import type { TaskFile } from 'types/task';

type TaskDetailsFilesListProps = {
  files: TaskFile[];
  onFileDelete: (fileId: string) => void;
};

const TaskDetailsFilesList: FC<TaskDetailsFilesListProps> = ({ files, onFileDelete }) => {
  const [downloadTaskFile] = useLazyDownloadTaskFileQuery();

  const handleDownloadFile = async (filename: string, originalName: string): Promise<void> => {
    try {
      const url = await downloadTaskFile(filename).unwrap();

      downloadBlobUrl(url, originalName);
    } catch (error) {
      handleErrorToast(error, 'Ошибка при скачивании файла');
    }
  };

  return (
    <ul className="task-files-list">
      {files?.map(({ id, filename, originalName }) => (
        <li key={id} className="task-files-item">
          <FileIcon className="task-files-item-icon" />

          <button
            className="task-files-item-name"
            onClick={() => handleDownloadFile(filename, originalName)}
            type="button"
          >
            {originalName}
          </button>

          <DeleteIcon
            className="task-files-item-icon delete-icon"
            onClick={() => onFileDelete(id)}
            role="button"
            tabIndex={0}
          />
        </li>
      ))}
    </ul>
  );
};

export default memo(TaskDetailsFilesList);

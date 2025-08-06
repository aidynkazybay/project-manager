// libraries
import { type FC, useCallback, useMemo } from 'react';
import { useParams } from 'react-router-dom';
// components
import Loader from 'components/shared/Loader';
import Modal from 'components/shared/Modal';
import TaskDetailsFilesForm from 'components/Tasks/TaskDetails/Files/Form';
import TaskDetailsFilesGroup from 'components/Tasks/TaskDetails/Files/Group';
import TaskDetailsFilesHeader from 'components/Tasks/TaskDetails/Files/Header';
import TaskDetailsFilesImages from 'components/Tasks/TaskDetails/Files/Images';
import TaskDetailsFilesList from 'components/Tasks/TaskDetails/Files/List';
// helpers
import { handleErrorToast } from 'helpers/error';
import { splitFilesByType } from 'helpers/file';
import { showSuccessToast } from 'helpers/toast';
// hooks
import { useModal } from 'hooks/useModal';
import { useDeleteTaskFileMutation, useGetTaskFilesQuery } from 'store/services/taskFileApi';
// types
import type { TaskFile } from 'types/task';

const TaskDetailsFiles: FC = () => {
  const [deleteTaskFile] = useDeleteTaskFileMutation();

  const { taskId } = useParams<{ taskId: string }>();
  const { isOpen, toggleModal } = useModal();

  const { data: files = [], isLoading } = useGetTaskFilesQuery(taskId!, { skip: !taskId });

  const handleDeleteFile = useCallback(async (fileId: string): Promise<void> => {
    try {
      await deleteTaskFile({ taskId, fileId });
      showSuccessToast('Файл успешно удалён');
    } catch (error) {
      handleErrorToast(error, 'Ошибка при удалении файла задачи');
    }
  }, [deleteTaskFile, taskId]);

  const { imageFiles, nonImageFiles } = useMemo(() => splitFilesByType<TaskFile>(files), [files]);

  const renderImageFiles = useMemo(() => {
    if (!imageFiles?.length) {
      return null;
    }

    return (
      <TaskDetailsFilesGroup title="Изображения">
        <TaskDetailsFilesImages
          images={imageFiles}
          onDelete={handleDeleteFile}
        />
      </TaskDetailsFilesGroup>
    );
  }, [handleDeleteFile, imageFiles]);

  const renderNonImageFiles = useMemo(() => {
    if (!nonImageFiles?.length) {
      return null;
    }

    return (
      <TaskDetailsFilesGroup title="Файлы">
        <TaskDetailsFilesList
          files={nonImageFiles}
          onFileDelete={handleDeleteFile}
        />
      </TaskDetailsFilesGroup>
    );
  }, [handleDeleteFile, nonImageFiles]);

  const renderFiles = useMemo(() => {
    if (!files?.length) {
      return <p className="task-files-empty">Файлы отсутствуют</p>;
    }

    return (
      <div className="task-files-content">
        {renderImageFiles}
        {renderNonImageFiles}
      </div>
    );
  }, [
    files?.length,
    renderImageFiles,
    renderNonImageFiles,
  ]);

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="task-files">
      <TaskDetailsFilesHeader onClick={toggleModal} />

      {renderFiles}

      <Modal isOpen={isOpen} onClose={toggleModal} title="Добавить файлы">
        <TaskDetailsFilesForm onClose={toggleModal} />
      </Modal>
    </div>
  );
};

export default TaskDetailsFiles;

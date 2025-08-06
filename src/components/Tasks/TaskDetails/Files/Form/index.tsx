// libraries
import { type FC } from 'react';
import { useParams } from 'react-router-dom';
import type { ObjectSchema } from 'yup';
// components
import FileInput from 'components/shared/Form/FileInput';
import ModalForm from 'components/shared/ModalForm';
// config
import { TASK_FILES_SCHEMA } from 'components/Tasks/TaskDetails/config';
// helpers
import { showErrorToast } from 'helpers/toast';
// hooks
import { useUploadFiles } from 'hooks/useUploadFiles';
import { useGetTaskFilesQuery } from 'store/services/taskFileApi';
// types
import type { AddTaskFiles } from 'components/Tasks/TaskDetails/types';

type TaskDetailsFilesFormProps = {
  onClose: () => void;
};

const TaskDetailsFilesForm: FC<TaskDetailsFilesFormProps> = ({ onClose }) => {
  const { taskId } = useParams<{ taskId: string }>();
  const { uploadFiles, isUploading } = useUploadFiles();
  const { data: existingFiles = [] } = useGetTaskFilesQuery(taskId!, { skip: !taskId });

  const handleSubmit = async (data: AddTaskFiles): Promise<void> => {
    const { failedUploads } = await uploadFiles(taskId, data.files, existingFiles);

    if (failedUploads?.length) {
      showErrorToast(`Не удалось загрузить: ${failedUploads?.map(({ file }) => file.name).join(', ')}`);
    }
  };

  return (
    <ModalForm<ObjectSchema<AddTaskFiles>>
      buttonText="Загрузить"
      className="task-files-form"
      errorMessage="Ошибка при загрузке файлов"
      isLoading={isUploading}
      onClose={onClose}
      onSubmitFn={handleSubmit}
      schema={TASK_FILES_SCHEMA}
      successMessage="Файлы успешно загружены"
    >
      <FileInput<AddTaskFiles>
        className="form-field"
        disabled={isUploading}
        label="Файлы"
        name="files"
      />
    </ModalForm>
  );
};

export default TaskDetailsFilesForm;

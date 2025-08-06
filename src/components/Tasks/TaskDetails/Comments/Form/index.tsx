// libraries
import type { FC } from 'react';
import { useParams } from 'react-router-dom';
import type { ObjectSchema } from 'yup';
// components
import Button from 'components/shared/Button';
import Form from 'components/shared/Form';
import TextArea from 'components/shared/Form/TextArea';
// config
import { TASK_COMMENT_DEFAULT_VALUES, TASK_COMMENT_SCHEMA } from 'components/Tasks/TaskDetails/config';
// helpers
import { handleErrorToast } from 'helpers/error';
// hooks
import { useAddTaskCommentMutation } from 'store/services/taskApi';
// types
import type { AddTaskComment } from 'components/Tasks/TaskDetails/types';

const TaskDetailsCommentsForm: FC = () => {
  const [addTaskComment] = useAddTaskCommentMutation();
  const { taskId } = useParams<{ taskId: string }>();

  const handleSubmit = async (data: AddTaskComment): Promise<void> => {
    if (!data.text.trim()) {
      return;
    }

    try {
      await addTaskComment({ taskId, ...data }).unwrap();
    } catch (error) {
      handleErrorToast(error, 'Ошибка при добавлении комментария');
    }
  };

  return (
    <Form<ObjectSchema<AddTaskComment>>
      className="task-comments-form"
      defaultValues={TASK_COMMENT_DEFAULT_VALUES}
      onSubmit={handleSubmit}
      schema={TASK_COMMENT_SCHEMA}
    >
      <TextArea<AddTaskComment>
        className="task-comments-form-field"
        name="text"
        placeholder="Напишите комментарий"
        rows={2}
      />

      <Button className="task-comments-form-btn" mode="small" type="submit">
        Отправить
      </Button>
    </Form>
  );
};

export default TaskDetailsCommentsForm;

// libraries
import { type FC, useMemo } from 'react';
import { useParams } from 'react-router-dom';
// components
import Loader from 'components/shared/Loader';
import Modal from 'components/shared/Modal';
import PageHeading from 'components/shared/PageHeading';
import Tasks from 'components/Tasks';
import AddTaskForm from 'components/Tasks/AddTaskForm';
// hooks
import { useModal } from 'hooks/useModal';
import { useGetProjectByIdQuery } from 'store/services/projectApi';

const ProjectDetails: FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const { isOpen, toggleModal } = useModal();

  const { data: project, isLoading, isError } = useGetProjectByIdQuery(projectId!, { skip: !projectId });

  const { name, description } = project || {};

  const memoizedTasks = useMemo(() => <Tasks />, []);

  const renderProjectDetailsDescription = () => {
    if (!description) {
      return null;
    }

    return (
      <div className="project-details-description">
        <h5 className="project-details-description-title">
          Описание проекта
        </h5>

        <p className="project-details-description-text">
          {description}
        </p>
      </div>
    );
  };

  if (isLoading) {
    return <Loader />;
  }

  if (isError || !project) {
    return <p>Проект не найден</p>;
  }

  return (
    <div className="project-details">
      <PageHeading
        buttonText="Создать задачу"
        onButtonClick={toggleModal}
        title={name}
      />

      {renderProjectDetailsDescription()}

      {memoizedTasks}

      <Modal isOpen={isOpen} onClose={toggleModal} title="Добавить задачу">
        <AddTaskForm onClose={toggleModal} projectId={projectId} />
      </Modal>
    </div>
  );
};

export default ProjectDetails;

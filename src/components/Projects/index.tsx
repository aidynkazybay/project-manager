// libraries
import { type FC } from 'react';
// components
import AddProjectForm from 'components/Projects/AddProjectForm';
import ProjectsList from 'components/Projects/List';
import Loader from 'components/shared/Loader';
import Modal from 'components/shared/Modal';
import PageHeading from 'components/shared/PageHeading';
import Pagination from 'components/shared/Pagination';
// hooks
import { useModal } from 'hooks/useModal';
import { useProjects } from 'hooks/useProjects';

const Projects: FC = () => {
  const { isOpen, toggleModal } = useModal();

  const {
    projects,
    totalPages,
    isLoading,
    handlePaginate,
  } = useProjects();

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="home">
      <PageHeading
        buttonText="Создать проект"
        onButtonClick={toggleModal}
        title="Проекты"
      />

      <ProjectsList projects={projects} />

      <Pagination
        onPaginate={handlePaginate}
        totalPages={totalPages}
      />

      <Modal isOpen={isOpen} onClose={toggleModal} title="Добавить проект">
        <AddProjectForm onClose={toggleModal} />
      </Modal>
    </div>
  );
};

export default Projects;

// libraries
import { type FC, memo } from 'react';
// components
import ProjectCard from 'components/Projects/ProjectCard';
// types
import type { Project } from 'types/project';

type ProjectsListProps = {
  projects: Project[];
};

const ProjectsList: FC<ProjectsListProps> = ({ projects }) => {
  if (!projects?.length) {
    return <p className="projects-empty" role="alert">Нет проектов</p>;
  }

  return (
    <section aria-label="Список проектов" className="projects-list">
      {projects?.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </section>
  );
};

export default memo(ProjectsList);

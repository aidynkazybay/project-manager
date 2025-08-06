// libraries
import { type FC, memo } from 'react';
import { Link } from 'react-router-dom';
// helpers
import { getProjectDetailsPath } from 'helpers/navigation';
// types
import type { Project } from 'types/project';

type ProjectCardProps = {
  project: Project;
};

const ProjectCard: FC<ProjectCardProps> = ({ project }) => {
  const { id, name, description } = project || {};

  const renderDescription = () => {
    if (!description) {
      return null;
    }

    return (
      <p className="project-card-description">
        {description}
      </p>
    );
  };

  return (
    <article className="project-card">
      <Link className="project-card-title" to={getProjectDetailsPath(id)}>
        {name}
      </Link>

      {renderDescription()}
    </article>
  );
};

export default memo(ProjectCard);

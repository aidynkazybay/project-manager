// libraries
import { type FC } from 'react';
import { useNavigate } from 'react-router-dom';
import { MenuItem } from '@blueprintjs/core';
import { Select } from '@blueprintjs/select';
// components
import ProjectSearchInput from 'components/layout/AppLayout/Header/Search/Input';
import HeaderSearchItemRenderer from 'components/layout/AppLayout/Header/Search/ItemRenderer';
// helpers
import { getProjectDetailsPath } from 'helpers/navigation';
// hooks
import { useProjects } from 'hooks/useProjects';
// types
import type { Project } from 'types/project';

const HeaderSearch: FC = () => {
  const navigate = useNavigate();
  const { projects } = useProjects();

  const handleProjectSelect = (project: Project): void => {
    navigate(getProjectDetailsPath(project?.id));
  };

  return (
    <div className="header-search">
      <Select<Project>
        className="header-search-select"
        filterable={false}
        itemPredicate={() => true}
        itemRenderer={HeaderSearchItemRenderer}
        items={projects}
        noResults={<MenuItem disabled text="Ничего не найдено" />}
        onItemSelect={handleProjectSelect}
        popoverProps={{ minimal: true }}
      >
        <ProjectSearchInput />
      </Select>
    </div>
  );
};

export default HeaderSearch;

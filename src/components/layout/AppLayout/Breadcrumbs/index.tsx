// libraries
import type { FC } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumb, Breadcrumbs as BPBreadcrumbs } from '@blueprintjs/core';
// hooks
import { useBreadcrumbs } from 'components/layout/AppLayout/Breadcrumbs/useBreadcrumbs';

type BreadcrumbsProps = {};

const Breadcrumbs: FC<BreadcrumbsProps> = () => {
  const breadcrumbs = useBreadcrumbs();

  const items = breadcrumbs.map(({ label, path }) => ({
    children: (
      <Breadcrumb className="breadcrumb">
        <Link to={path}>{label}</Link>
      </Breadcrumb>
    ),
  }));

  return (
    <BPBreadcrumbs className="breadcrumbs" items={items} />
  );
};

export default Breadcrumbs;

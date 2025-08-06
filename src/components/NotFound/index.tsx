// libraries
import type { FC } from 'react';
import { useNavigate } from 'react-router-dom';
// components
import Button from 'components/shared/Button';
// constants
import { PATHS } from 'constants/routes';
// static
import WarningIcon from 'assets/icons/warning.svg?react';

const NotFound: FC = () => {
  const navigate = useNavigate();

  const handleBackToProjects = () => navigate(PATHS.PROJECTS);

  return (
    <div className="not-found">
      <div className="not-found-inner">
        <h1 className="not-found-title">
          404
        </h1>

        <h2 className="not-found-subtitle">
          <WarningIcon className="not-found-subtitle-icon" />
          Страница, которую вы искали, не найдена.
        </h2>

        <p className="not-found-text">
          Возможно, вы указали неверный адрес или страница была перемещена.
        </p>

        <Button
          className="not-found-btn"
          onClick={handleBackToProjects}
          type="button"
        >
          На главную
        </Button>
      </div>
    </div>
  );
};

export default NotFound;

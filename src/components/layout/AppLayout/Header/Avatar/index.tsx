// libraries
import {
  type FC, useCallback, useMemo, useState,
} from 'react';
import { useNavigate } from 'react-router-dom';
import { Popover } from '@blueprintjs/core';
// components
import HeaderAvatarMenu from 'components/layout/AppLayout/Header/Avatar/Menu';
import UserAvatar from 'components/shared/UserAvatar';
// constants
import { PATHS } from 'constants/routes';
// helpers
import { removeAuthToken, removeUserId } from 'helpers/auth';
// types
import type { HeaderAvatarMenuItemKey } from 'components/layout/AppLayout/Header/types';

const HeaderAvatar: FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handlers: Record<HeaderAvatarMenuItemKey, () => void> = useMemo(() => ({
    profile: () => navigate(PATHS.PROFILE),
    logout: () => {
      removeAuthToken();
      removeUserId();

      navigate(PATHS.LOGIN);
    },
  }), [navigate]);

  const handleClick = useCallback((key: HeaderAvatarMenuItemKey) => {
    handlers[key]();
    setIsMenuOpen(false);
  }, [handlers]);

  const handleInteraction = (nextOpenState: boolean) => setIsMenuOpen(nextOpenState);

  return (
    <div className="header-avatar">
      <Popover
        content={<HeaderAvatarMenu onClick={handleClick} />}
        interactionKind="click"
        isOpen={isMenuOpen}
        onInteraction={handleInteraction}
        position="bottom-right"
      >
        <UserAvatar />
      </Popover>
    </div>
  );
};

export default HeaderAvatar;

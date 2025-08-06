// libraries
import type { FC } from 'react';
// components
import HeaderAvatar from 'components/layout/AppLayout/Header/Avatar';
import ProjectSearch from 'components/layout/AppLayout/Header/Search';
import Logo from 'components/shared/Logo';

const Header: FC = () => (
  <header className="header">
    <div className="container">
      <div className="header-inner">
        <div className="header-top">
          <Logo className="header-logo" />

          <HeaderAvatar />
        </div>

        <div className="header-bottom">
          <ProjectSearch />
        </div>
      </div>
    </div>
  </header>
);

export default Header;

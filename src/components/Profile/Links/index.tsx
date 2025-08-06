// libraries
import type { FC } from 'react';
// config
import { PROFILE_LINKS } from 'components/Profile/config';

const ProfileLinks: FC = () => (
  <div className="profile-section profile-links-section">
    <div className="profile-links">
      {PROFILE_LINKS.map(({
        icon: Icon,
        key,
        label,
        link,
        linkText,
      }) => (
        <div key={key} className="profile-link-row">
          <Icon className="profile-link-icon" />

          <span className="profile-link-label">
            {label}
          </span>

          <a
            className="profile-link"
            href={link}
            rel="noopener noreferrer"
            target="_blank"
          >
            {linkText}
          </a>
        </div>
      ))}
    </div>
  </div>
);

export default ProfileLinks;

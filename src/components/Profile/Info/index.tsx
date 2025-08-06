// libraries
import type { FC } from 'react';
// config
import { PROFILE_INFO } from 'components/Profile/config';

const ProfileInfo: FC = () => (
  <div className="profile-section profile-info-section">
    <div className="profile-info">
      {PROFILE_INFO.map(({ key, label, value }) => (
        <div key={key} className="profile-info-row">
          <span className="profile-info-label">
            {label}
          </span>

          <span className="profile-info-value">
            {value}
          </span>
        </div>
      ))}
    </div>
  </div>
);

export default ProfileInfo;

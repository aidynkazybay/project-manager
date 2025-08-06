// libraries
import type { FC } from 'react';
// components
import ProfileAvatar from 'components/Profile/Avatar';
import ProfileInfo from 'components/Profile/Info';
import ProfileLinks from 'components/Profile/Links';
import ProfileTasks from 'components/Profile/Tasks';
import Loader from 'components/shared/Loader';
// helpers
import { getUserId } from 'helpers/auth';
// hooks
import { useGetUserInfoQuery } from 'store/services/userApi';

const Profile: FC = () => {
  const userId = getUserId();

  const { data: userInfo, isLoading } = useGetUserInfoQuery(userId!, { skip: !userId });

  const { username, assignedTasks = [] } = userInfo ?? {};

  const renderAssignedTasks = () => {
    if (!assignedTasks?.length) {
      return (
        <div className="profile-section">
          <p>У вас нет порученных задач</p>
        </div>
      );
    }

    return <ProfileTasks tasks={assignedTasks} />;
  };

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="profile">
      <div className="profile-column">
        <ProfileAvatar username={username} />
        <ProfileLinks />
      </div>

      <div className="profile-column">
        <ProfileInfo />
        {renderAssignedTasks()}
      </div>
    </div>
  );
};

export default Profile;

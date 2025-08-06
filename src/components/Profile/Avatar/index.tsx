// libraries
import { type FC } from 'react';
// components
import ProfileChangePasswordForm from 'components/Profile/ChangePasswordForm';
import Modal from 'components/shared/Modal';
import UserAvatar from 'components/shared/UserAvatar';
// hooks
import { useModal } from 'hooks/useModal';

type ProfileAvatarProps = {
  username: string;
};

const ProfileAvatar: FC<ProfileAvatarProps> = ({ username }) => {
  const { isOpen, toggleModal } = useModal();

  const profileUserName = username || 'User';

  return (
    <div className="profile-section profile-avatar-section">
      <div className="profile-avatar-wrapper">
        <UserAvatar className="profile-avatar" />

        <h3 className="profile-avatar-title">
          {profileUserName}
        </h3>

        <span className="profile-avatar-subtitle">
          Frontend Developer
        </span>

        <button className="profile-avatar-btn" onClick={toggleModal} type="button">
          Поменять пароль
        </button>
      </div>

      <Modal isOpen={isOpen} onClose={toggleModal} title="Изменить пароль">
        <ProfileChangePasswordForm onClose={toggleModal} />
      </Modal>
    </div>
  );
};

export default ProfileAvatar;

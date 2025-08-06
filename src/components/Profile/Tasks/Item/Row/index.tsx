// libraries
import { type FC, memo } from 'react';
import { Link } from 'react-router-dom';

type ProfileTasksItemRowProps = {
  caption: string;
  link?: string;
  value: string;
};

const ProfileTasksItemRow: FC<ProfileTasksItemRowProps> = ({ caption, link, value }) => {
  const renderRowContent = () => {
    if (!link) {
      return <span className="profile-task-item-text">{value}</span>;
    }

    return <Link className="profile-task-item-link" to={link}>{value}</Link>;
  };

  return (
    <section className="profile-task-item-row">
      <h6 className="profile-task-item-caption">
        {caption}
      </h6>

      {renderRowContent()}
    </section>
  );
};

export default memo(ProfileTasksItemRow);

// libraries
import { type FC, memo } from 'react';
// components
import ProfileTasksItem from 'components/Profile/Tasks/Item';
// types
import type { Task } from 'types/task';

type ProfileTasksProps = {
  tasks: Task[];
};

const ProfileTasks: FC<ProfileTasksProps> = ({ tasks }) => (
  <div className="profile-tasks">
    {tasks?.map((task) => (
      <ProfileTasksItem key={task.id} task={task} />
    ))}
  </div>
);

export default memo(ProfileTasks);

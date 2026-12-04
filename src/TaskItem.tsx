import React from 'react';
import type { Task } from './TaskBoard';

interface TaskItemProps {
  task: Task;
}

const TaskItem: React.FC<TaskItemProps> = ({ task }) => {
  return (
    <li style={{ 
      textDecoration: task.isCompleted ? 'line-through' : 'none',
      color: task.isCompleted ? '#888' : '#000',
      marginBottom: '8px',
      listStyleType: 'none',
      fontSize: '18px'
    }}>
      {task.title}
    </li>
  );
};

export default TaskItem;
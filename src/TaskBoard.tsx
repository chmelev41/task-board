import React from 'react';
import TaskItem from './TaskItem';

// 1. Типизированный интерфейс Task
export interface Task {
  id: number;
  title: string;
  isCompleted: boolean;
}

// 2. Типизация props массива
interface TaskBoardProps {
  tasks: Task[];
}

const TaskBoard: React.FC<TaskBoardProps> = ({ tasks }) => {
  // 4. Обработка пустого списка
  if (tasks.length === 0) {
    return <p style={{ color: 'red', fontWeight: 'bold' }}>Задач нет</p>;
  }

  return (
    <div>
      <h2>Мои задачи</h2>
      <ul style={{ padding: 0 }}>
        {/* 3. Рендеринг через map() с key={task.id} */}
        {tasks.map((task) => (
          <TaskItem key={task.id} task={task} />
        ))}
      </ul>
    </div>
  );
};

export default TaskBoard;
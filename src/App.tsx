import React from 'react';
import TaskBoard from './TaskBoard';
import type { Task } from './TaskBoard';

const App: React.FC = () => {
  const myTasks: Task[] = [
    { id: 1, title: 'Изучить React', isCompleted: true },
    { id: 2, title: 'Сделать домашнее задание', isCompleted: false },
    { id: 3, title: 'Выпить кофе', isCompleted: false },
  ];

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <TaskBoard tasks={myTasks} />
    </div>
  );
};

export default App;

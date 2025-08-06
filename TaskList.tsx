
import React from 'react';
import type { Task } from '../types';
import TaskItem from './TaskItem';

interface TaskListProps {
  tasks: Task[];
  onToggleTask: (id: number) => void;
  onDeleteTask: (id: number) => void;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, onToggleTask, onDeleteTask }) => {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-10 px-4">
        <p className="text-stone-500">Your task list is empty.</p>
        <p className="text-stone-400 text-sm">Add a task above to get started!</p>
      </div>
    );
  }

  return (
    <ul id="taskList" className="list-none p-0 mb-4 h-64 overflow-y-auto pr-2">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onToggle={onToggleTask} onDelete={onDeleteTask} />
      ))}
    </ul>
  );
};

export default TaskList;

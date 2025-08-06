
import React from 'react';
import type { Task } from '../types';

interface TaskItemProps {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle, onDelete }) => {
  return (
    <li
      className={`bg-stone-50 p-3.5 mb-2 rounded-lg flex items-center gap-4 transition-all duration-300 ease-in-out transform hover:scale-105 ${
        task.completed ? 'opacity-60' : ''
      }`}
    >
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        className="w-5 h-5 text-emerald-500 rounded-sm border-stone-300 focus:ring-emerald-400 cursor-pointer shrink-0"
      />
      <span className={`flex-1 text-left text-stone-700 ${task.completed ? 'line-through text-stone-400' : ''}`}>
        {task.text}
      </span>
      <button
        onClick={() => onDelete(task.id)}
        className="bg-red-100 text-red-500 hover:bg-red-200 rounded-full w-7 h-7 flex items-center justify-center text-sm font-bold transition-colors shrink-0"
        aria-label={`Delete task: ${task.text}`}
      >
        ✕
      </button>
    </li>
  );
};

export default TaskItem;

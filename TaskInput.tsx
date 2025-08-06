
import React from 'react';

interface TaskInputProps {
  newTaskText: string;
  setNewTaskText: (text: string) => void;
  onAddTask: () => void;
}

const TaskInput: React.FC<TaskInputProps> = ({ newTaskText, setNewTaskText, onAddTask }) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onAddTask();
    }
  };

  return (
    <div className="input-group flex gap-2 mb-6">
      <input
        type="text"
        id="taskInput"
        value={newTaskText}
        onChange={(e) => setNewTaskText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Type a task..."
        className="flex-1 p-3 rounded-lg border border-stone-300 text-base focus:outline-none focus:ring-2 focus:ring-emerald-400 transition w-full"
      />
      <button
        id="addTask"
        onClick={onAddTask}
        className="px-5 py-3 bg-emerald-500 text-white rounded-lg cursor-pointer text-base hover:bg-emerald-600 transition-colors shrink-0 flex items-center justify-center font-semibold"
      >
        <span className="mr-1 text-xl">➕</span> Add
      </button>
    </div>
  );
};

export default TaskInput;

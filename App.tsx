
import React, { useState, useMemo } from 'react';
import type { Task } from './types';
import ProgressBar from './components/ProgressBar';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTaskText, setNewTaskText] = useState<string>('');

  const handleAddTask = () => {
    const trimmedText = newTaskText.trim();
    if (trimmedText !== '') {
      const newTask: Task = {
        id: Date.now(),
        text: trimmedText,
        completed: false,
      };
      setTasks([newTask, ...tasks]);
      setNewTaskText('');
    }
  };

  const handleToggleTask = (id: number) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDeleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const handleClearAllTasks = () => {
    setTasks([]);
  };

  const { completedCount, progressPercentage } = useMemo(() => {
    const totalTasks = tasks.length;
    if (totalTasks === 0) {
      return { completedCount: 0, progressPercentage: 0 };
    }
    const completed = tasks.filter((t) => t.completed).length;
    const percentage = (completed / totalTasks) * 100;
    return { completedCount: completed, progressPercentage: percentage };
  }, [tasks]);

  const allTasksCompleted = progressPercentage === 100 && tasks.length > 0;

  return (
    <div className="bg-stone-100 font-mono text-stone-800 flex items-center justify-center min-h-screen p-4">
      <main className="app bg-white p-8 rounded-2xl shadow-xl w-full max-w-md mx-auto text-center flex flex-col">
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-stone-700 flex items-center justify-center gap-3">
            <span role="img" aria-label="leaf">🌿</span>
            Today's Tasks
          </h1>
        </header>

        <TaskInput 
          newTaskText={newTaskText}
          setNewTaskText={setNewTaskText}
          onAddTask={handleAddTask}
        />

        <TaskList 
          tasks={tasks}
          onToggleTask={handleToggleTask}
          onDeleteTask={handleDeleteTask}
        />

        <div className={`transition-opacity duration-500 ${allTasksCompleted ? 'opacity-100' : 'opacity-0 h-0'}`}>
           {allTasksCompleted && (
            <div id="congratsMessage" className="mt-6 text-xl text-emerald-600 font-semibold">
              🎉 You did it! All tasks complete! 🎉
            </div>
          )}
        </div>
        
        <ProgressBar progress={progressPercentage} />

        {tasks.length > 0 && (
          <div className="mt-6 border-t pt-6 border-stone-200">
            <button
              onClick={handleClearAllTasks}
              className="w-full py-2 px-4 border border-amber-500 text-amber-600 rounded-lg hover:bg-amber-500 hover:text-white transition-colors font-semibold text-sm"
              aria-label="Clear all tasks and reset the board"
            >
              Clear All & Reset
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;

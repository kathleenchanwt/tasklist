
import React from 'react';

interface ProgressBarProps {
  progress: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ progress }) => {
  return (
    <div className="progress-section mt-8 w-full">
      <div className="progress-bar-bg w-full h-5 bg-stone-200 rounded-full overflow-hidden mb-2 shadow-inner">
        <div
          className="progress-bar-fill h-full bg-emerald-500 transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <p className="progress-text text-sm text-stone-600">{Math.round(progress)}% completed</p>
    </div>
  );
};

export default ProgressBar;

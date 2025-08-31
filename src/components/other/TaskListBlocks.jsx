import React from 'react';

const TaskListBlocks = ({ data }) => {
  return (
    <div className="flex items-center justify-center bg-gray-900 py-8">
      <div className="grid grid-cols-2 gap-6 w-full max-w-4xl">
        {/* New Task */}
        <div className="bg-gray-800 rounded-xl p-8 text-white font-semibold flex flex-col items-center justify-center shadow-lg border border-gray-700">
          <span className="text-4xl text-blue-400 font-bold">
            {data.taskCount.newTask}
          </span>
          <span className="text-lg mt-2 text-gray-300">New Task</span>
        </div>

        {/* Completed */}
        <div className="bg-gray-800 rounded-xl p-8 text-white font-semibold flex flex-col items-center justify-center shadow-lg border border-gray-700">
          <span className="text-4xl text-green-400 font-bold">
            {data.taskCount.completed}
          </span>
          <span className="text-lg mt-2 text-gray-300">Completed</span>
        </div>

        {/* Active */}
        <div className="bg-gray-800 rounded-xl p-8 text-white font-semibold flex flex-col items-center justify-center shadow-lg border border-gray-700">
          <span className="text-4xl text-yellow-400 font-bold">
            {data.taskCount.active}
          </span>
          <span className="text-lg mt-2 text-gray-300">Active</span>
        </div>

        {/* Failed */}
        <div className="bg-gray-800 rounded-xl p-8 text-white font-semibold flex flex-col items-center justify-center shadow-lg border border-gray-700">
          <span className="text-4xl text-red-400 font-bold">
            {data.taskCount.failed}
          </span>
          <span className="text-lg mt-2 text-gray-300">Failed</span>
        </div>
      </div>
    </div>
  );
};

export default TaskListBlocks;

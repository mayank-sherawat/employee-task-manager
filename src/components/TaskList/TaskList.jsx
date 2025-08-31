import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'

const TaskList = ({ data }) => {
  return (
    <div className="w-full mt-0">
     
      <div className="bg-gray-800 py-4 px-6 flex items-center gap-2 shadow-md border-b border-gray-700">
        <span className="text-2xl">📝</span>
        <h2 className="text-2xl font-bold text-white">Task Board</h2>
      </div>

      <div
        id="tasklist"
        className="bg-gray-900 h-[50vh] rounded-b-2xl shadow-lg 
                   overflow-x-auto flex items-start gap-6 
                   px-6 py-6 scrollbar-thin 
                   scrollbar-thumb-gray-700 scrollbar-track-gray-800"
      >
        {data.tasks.length > 0 ? (
          data.tasks.map((elem, idx) => {
            if (elem.active) {
              return <AcceptTask key={idx} data={elem} />
            } else if (elem.newTask) {
              return <NewTask key={idx} data={elem} />
            } else if (elem.completed) {
              return <CompleteTask key={idx} data={elem} />
            } else if (elem.failed) {
              return <FailedTask key={idx} data={elem} />
            } else {
              return null
            }
          })
        ) : (
          <p className="text-center w-full text-gray-400 font-medium">
            No tasks available
          </p>
        )}
      </div>
    </div>
  )
}

export default TaskList

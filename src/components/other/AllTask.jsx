import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AllTask = () => {
  const [userData] = useContext(AuthContext)

  return (
    <div className="bg-gray-900 p-6 shadow-xl border border-gray-800 ">

      <div className="bg-gradient-to-r from-gray-800 to-gray-700 py-4 px-6 flex justify-between rounded-t-xl text-gray-200 font-semibold text-lg tracking-wide">
        <h2 className="w-1/5">Employee Name</h2>
        <h3 className="w-1/5 text-blue-400">New Task</h3>
        <h5 className="w-1/5 text-yellow-400">Active Task</h5>
        <h5 className="w-1/5 text-green-400">Completed</h5>
        <h5 className="w-1/5 text-red-400">Failed</h5>
      </div>


      <div className="divide-y divide-gray-700">
        {userData.map((elem, idx) => (
          <div
            key={idx}
            className={`flex justify-between py-4 px-6 text-base font-medium text-gray-300 transition 
              ${idx % 2 === 0 ? 'bg-gray-800/60' : 'bg-gray-900/40'} 
              hover:bg-gray-800`}
          >
            <h2 className="w-1/5 font-semibold text-gray-200">{elem.firstname}</h2>
            <h3 className="w-1/5 text-blue-400">{elem.taskCount.newTask}</h3>
            <h5 className="w-1/5 text-yellow-400">{elem.taskCount.active}</h5>
            <h5 className="w-1/5 text-green-400">{elem.taskCount.completed}</h5>
            <h5 className="w-1/5 text-red-400">{elem.taskCount.failed}</h5>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AllTask

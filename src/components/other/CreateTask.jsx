import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'

export default function CreateTask() {
  const [userData, setUserData] = useContext(AuthContext)

  const [taskTitle, settaskTitle] = useState('')
  const [taskDescription, settaskDescription] = useState('')
  const [taskDate, settaskDate] = useState('')
  const [assignTo, setassignTo] = useState('')
  const [category, setcategory] = useState('')

  const [newtask, setnewtask] = useState('')

  const submitHandler = (e) => {
    e.preventDefault()
    const taskObj ={
      taskTitle,
      taskDescription,
      taskDate,
      assignTo,
      category,
      active: false,
      newTask: true,
      failed: false,
      completed: false,
    }
    const data = userData.map((elem) => {
    if (assignTo === elem.firstname) {
      return {
        ...elem,
        tasks: [...elem.tasks, taskObj], // add task properly
        taskCount: {
          ...elem.taskCount,
          newTask: elem.taskCount.newTask + 1,
        },
      }
    }
    return elem
  })

    setUserData(data)

    settaskTitle('')
    settaskDescription('')
    settaskDate('')
    setassignTo('')
    setcategory('')
  }

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center py-10">
      <div className="bg-gray-900 w-full max-w-3xl rounded-2xl p-8 shadow-xl border border-gray-800">
        <h2 className="text-2xl font-semibold text-emerald-400 mb-6 flex items-center gap-2">
          <span className="text-gray-400 cursor-pointer hover:text-emerald-400 transition"></span>
          Create Task
        </h2>

        <form onSubmit={submitHandler} className="space-y-6">
          <div>
            <label className="block text-gray-300 mb-2">Task Title</label>
            <input
              type="text"
              placeholder="Make a UI design"
              className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-emerald-500"
              value={taskTitle}
              onChange={(e) => settaskTitle(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-2">Description</label>
            <textarea
              placeholder="Detailed description of task (Max 500 words)"
              rows="4"
              className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-emerald-500"
              value={taskDescription}
              onChange={(e) => settaskDescription(e.target.value)}
            ></textarea>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-300 mb-2">Date</label>
              <input
                type="date"
                className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-emerald-500"
                value={taskDate}
                onChange={(e) => settaskDate(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-gray-300 mb-2">Assign To</label>
              <input
                type="text"
                placeholder="Employee name"
                className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-emerald-500"
                value={assignTo}
                onChange={(e) => setassignTo(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-300 mb-2">Category</label>
            <input
              type="text"
              placeholder="Design, Development, etc..."
              className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-emerald-500"
              value={category}
              onChange={(e) => setcategory(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition"
          >
            Create Task
          </button>
        </form>
      </div>
    </div>
  )
}

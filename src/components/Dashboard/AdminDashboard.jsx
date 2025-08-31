import React from 'react'
import CreateTask from '../other/createTask'
import AllTask from '../other/AllTask'
import Header from '../other/Header'

const AdminDashboard = ({ changeUser }) => {
  return (
    <div>
      <Header changeUser={changeUser} userName="Admin" />
      <CreateTask />
      <AllTask />
    </div>
  )
}

export default AdminDashboard

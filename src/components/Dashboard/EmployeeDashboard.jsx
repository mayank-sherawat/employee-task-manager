import React from 'react'
import Header from '../other/Header'
import TaskListBlocks from '../other/TaskListBlocks'
import TaskList from '../TaskList/TaskList'

const EmployeeDashboard = ({ data, changeUser }) => {
  return (
    <div>
      <Header changeUser={changeUser} userName={data?.firstname || "Employee"} />
      <TaskListBlocks data={data} />
      <TaskList data={data} />
    </div>
  )
}

export default EmployeeDashboard

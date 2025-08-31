import React, { useState } from 'react'

const Login = ({ handleLogin }) => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const submitHandler = (e) => {
    e.preventDefault()
    handleLogin(email, password)
    setEmail("")
    setPassword("")
  }

  return (
    <div className="flex h-screen w-screen items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      <div className="bg-gray-900 shadow-2xl border border-emerald-600 p-10 rounded-2xl w-[400px]">
        {/* App title */}
        <h1 className="text-4xl font-extrabold text-emerald-400 text-center mb-2">
          Employee Task Manager
        </h1>
        <p className="text-center text-gray-400 mb-8">
          Please login to continue
        </p>

        <form onSubmit={submitHandler} className="flex flex-col gap-4">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-gray-800 border border-gray-700 py-3 px-4 rounded-xl text-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            required
            type="email"
            placeholder="Email"
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="bg-gray-800 border border-gray-700 py-3 px-4 rounded-xl text-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            required
            type="password"
            placeholder="Password"
          />
          <button className="w-full py-3 rounded-xl text-lg font-semibold mt-4 text-white bg-gradient-to-r from-emerald-500 to-emerald-700 hover:from-emerald-600 hover:to-emerald-800 transition-all duration-300 shadow-lg">
            Login
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login

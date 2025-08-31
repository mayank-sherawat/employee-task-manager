import React from 'react'

const Header = (props) => {
  const logOut = () => {
    localStorage.setItem('loggedInUser', '')
    console.log(props.changeUser)
    props.changeUser('')
    // window.location.reload()
  }

  // Extract first letter of username
  const avatarLetter = props.userName ? props.userName.charAt(0).toUpperCase() : "U"

  return (
    <div className="flex justify-between items-center px-8 py-4 bg-gray-900 shadow-md border-b border-emerald-600">
      {/* Left: Avatar + Greeting */}
      <div className="flex items-center gap-3">
        {/* Avatar */}
        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-emerald-600 text-white font-bold text-xl shadow-md">
          {avatarLetter}
        </div>
        {/* Greeting */}
        <h1 className="text-2xl font-bold text-emerald-400 leading-tight">
          Hello, <span className="text-white">{props.userName}</span> 👋
        </h1>
      </div>

      {/* Right: Logout Button */}
      <button
        onClick={logOut}
        className="bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 text-white px-6 py-2 rounded-xl text-lg font-medium transition-all duration-300 shadow-lg"
      >
        Logout
      </button>
    </div>
  )
}

export default Header

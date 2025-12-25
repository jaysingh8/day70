import React from 'react'

const Nav = () => {
  return (
    <div className="bg-black flex justify-between items-center px-4 py-3">
      <div className="logo text-white font-semibold text-lg">DVSY</div>

      <div className="buttons flex items-center gap-2">
        <button className="text-white font-light bg-gray-800 text-sm px-4 py-2 rounded-md hover:bg-gray-700 transition">
          Designer
        </button>
        <button className="text-white font-light bg-gray-800 text-sm px-4 py-2 rounded-md hover:bg-gray-700 transition">
          Collabs
        </button>
        <button className="text-white font-light bg-gray-800 text-sm px-4 py-2 rounded-md hover:bg-gray-700 transition">
          Events
        </button>
        <button className="text-white font-light bg-gray-800 text-sm px-4 py-2 rounded-md hover:bg-gray-700 transition">
          Blog
        </button>
        <button className="text-white font-light bg-gray-800 text-sm px-4 py-2 rounded-md hover:bg-gray-700 transition">
          Cart
        </button>

        <button className="text-white font-light bg-red-700 text-sm px-4 py-2 rounded-md hover:bg-red-600 transition">
          Get In Touch
        </button>
      </div>
    </div>
  )
}

export default Nav

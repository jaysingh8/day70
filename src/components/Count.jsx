import React from 'react'

const Count = () => {
  return (
    <div className="mt-6 w-full grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
      <div className="flex flex-col items-center">
        <p className="text-sm text-gray-500 tracking-wide">DESIGNERS</p>
        <h1 className="text-2xl font-bold text-black">150+</h1>
      </div>

      <div className="flex flex-col items-center">
        <p className="text-sm text-gray-500 tracking-wide">CLIENTS</p>
        <h1 className="text-2xl font-bold text-black">500+</h1>
      </div>

      <div className="flex flex-col items-center">
        <p className="text-sm text-gray-500 tracking-wide">MARKET SPACE</p>
        <h1 className="text-2xl font-bold text-black">20K+</h1>
      </div>

      <div className="flex flex-col items-center">
        <p className="text-sm text-gray-500 tracking-wide">EVENTS</p>
        <h1 className="text-2xl font-bold text-black">50+</h1>
      </div>
    </div>
  )
}

export default Count

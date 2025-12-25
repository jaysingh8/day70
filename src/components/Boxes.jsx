import React from 'react'

const data = [
  {
    title: "INDEPENDENCY",
    desc: "Explore the creativity of independent designers from around the globe."
  },
  {
    title: "UNIQUITY",
    desc: "Discover the charm of unique pieces that stand out effortlessly."
  },
  {
    title: "QUALITY",
    desc: "Experience unparalleled craftsmanship and attention to detail."
  },
  {
    title: "SUSTAINABILITY",
    desc: "Embrace eco-conscious fashion choices without compromising on style."
  }
]

const Boxes = () => {
  return (
    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {data.map((item, index) => (
        <div
          key={index}
          className="bg-zinc-900 text-white p-6 rounded-xl shadow-md flex flex-col justify-between hover:bg-zinc-800 transition"
        >
          <div>
            <h3 className="text-xs tracking-widest text-gray-400 mb-3">
              {item.title}
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              {item.desc}
            </p>
          </div>

          <button className="mt-6 flex items-center gap-2 text-xs tracking-widest text-gray-400 hover:text-white transition">
            <span className="w-7 h-7 flex items-center justify-center border border-gray-500 rounded-full">
              →
            </span>
            LEARN MORE
          </button>
        </div>
      ))}
    </div>
  )
}

export default Boxes

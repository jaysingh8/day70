import React from 'react'

const Slidebar = () => {
  return (
    <div className=" p-3 bg-black">
      <div className="relative w-full h-[80vh] overflow-hidden rounded-lg">
        <img
          src="https://img.freepik.com/premium-vector/abstract-colorful-vector-background-red-color-flow-liquid-wave-design-brochure-website-flyer-fashion-creative-style-stream-fluid-acrylic-paint_440066-305.jpg?semt=ais_hybrid"
          alt=""
          className="w-full h-full object-cover brightness-50"
        />

        <div className="absolute inset-0 flex flex-col justify-center px-6 text-white">
          <h1 className="text-4xl md:text-5xl font-light tracking-widest">
            DESIGN
          </h1>
          <h1 className="text-4xl md:text-5xl font-light tracking-widest">
            & FREEDOM
          </h1>

          <p className="mt-4 max-w-md text-sm text-gray-200">
            Explore independent style by embracing uniqueness with our exclusive designer apparel.
          </p>

          <button className="mt-5 w-fit border border-white px-5 py-2 text-sm hover:bg-white hover:text-black transition">
            LEARN MORE
          </button>
        </div>
      </div>
    </div>
  )
}

export default Slidebar

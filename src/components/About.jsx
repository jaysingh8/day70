import React from 'react'

const About = () => {
  return (
    <div className="mt-12 w-full flex flex-col lg:flex-row rounded-2xl overflow-hidden bg-zinc-900 text-white">
      <div className="w-full lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
        <p className="text-xs tracking-widest text-gray-400 mb-4">ABOUT</p>

        <h1 className="text-3xl md:text-4xl font-light leading-tight mb-6">
          WHERE FASHION MEETS <br /> FREEDOM
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-300 leading-relaxed">
          <p>
            We believe that fashion should be an expression of individuality.
            We encourage creativity and originality in every item we offer,
            presenting customers with exclusive collections from independent designers.
            With a commitment to fostering a community of creativity and innovation.
          </p>

          <p>
            We strive to connect designers with fashion enthusiasts who appreciate
            the artistry and individuality behind each piece. Driven by our dedication
            to authenticity, we curate each collection with a keen eye for unique designs
            that inspire confidence and self-expression.
          </p>
        </div>
      </div>

      <div className="w-full lg:w-1/2 h-80 lg:h-auto">
        <img
          src="https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=800&q=80"
          alt="fashion"
          className="w-full h-100 object-cover"
        />
      </div>
    </div>
  )
}

export default About

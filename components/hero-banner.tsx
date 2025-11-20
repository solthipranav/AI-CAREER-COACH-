"use client"

export default function HeroBanner() {
  return (
    <div className="ml-64 gradient-accent dark:gradient-accent-dark rounded-xl m-6 p-12 text-white">
      <div className="max-w-2xl">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 text-balance">AI Career Coach Agent</h1>
        <p className="text-lg md:text-xl mb-8 opacity-95 leading-relaxed">
          Smarter career decisions start here — get tailored advice, real-time market insights, and a roadmap built just
          for you with the power of AI.
        </p>
        <button className="bg-white text-purple-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-all hover:scale-105">
          Let's Get Started
        </button>
      </div>
    </div>
  )
}

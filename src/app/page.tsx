import React from 'react'

const page = () => {
  return (
    <div>
      <div className="min-h-screen bg-gray-900 p-8">
      <h1 className="text-3xl font-bold text-center text-white mb-6">Image Gallery</h1>
      <div className="grid grid-cols-3 gap-4">
        <img src="/shari.jpg" alt="img1" className="rounded-lg shadow-lg hover:scale-105 transition-transform" />
        <img src="/shari.jpg" alt="img2" className="rounded-xl border-4 border-pink-500" />
        <img src="/shari.jpg" alt="img3" className="rounded-full ring-4 ring-green-400" />
      </div>
    </div>
    </div>
  )
}

export default page

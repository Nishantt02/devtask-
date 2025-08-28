import { useState } from "react";

function App(){
  return (
<div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-80 text-center">
        <h2 className="text-2xl font-bold mb-4">Hello Tailwind 🚀</h2>
        <p className="text-gray-600 mb-6">
          This is a simple card built with Tailwind CSS in React.
        </p>
        <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition">
          Click Me
        </button>
      </div>
    </div>
  )

}
export default App
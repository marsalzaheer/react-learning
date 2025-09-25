import { useState } from "react"


function App() {
  const [color, setColor] = useState("olive")

  return (
    <div
      className="w-full h-screen duration-200 relative"
      style={{ backgroundColor: color }}
    >
      <h1 className="text-center text-white text-4xl py-8">Background Changer</h1>
      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
        <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl overflow-x-auto max-w-full">
          <button
            onClick={() => setColor("red")}
            className="flex-shrink-0 outline-none px-4 py-1 rounded-full text-white shadow-lg bg-red-500 hover:scale-105 transition-transform"
            style={{ backgroundColor: "red" }}
          >
            Red
          </button>
          <button
            onClick={() => setColor("green")}
            className="flex-shrink-0 outline-none px-4 py-1 rounded-full text-white shadow-lg bg-green-500 hover:scale-105 transition-transform"
            style={{ backgroundColor: "green" }}
          >
            Green
          </button>
          <button
            onClick={() => setColor("blue")}
            className="flex-shrink-0 outline-none px-4 py-1 rounded-full text-white shadow-lg bg-blue-500 hover:scale-105 transition-transform"
            style={{ backgroundColor: "blue" }}
          >
            Blue
          </button>
          <button
            onClick={() => setColor("black")}
            className="flex-shrink-0 outline-none px-4 py-1 rounded-full text-white shadow-lg bg-black-500 hover:scale-105 transition-transform"
            style={{ backgroundColor: "black" }}
          >
            Black
          </button>
          <button
            onClick={() => setColor("pink")}
            className="flex-shrink-0 outline-none px-4 py-1 rounded-full text-white shadow-lg bg-pink-500 hover:scale-105 transition-transform"
            style={{ backgroundColor: "pink" }}
          >
            Pink
          </button>
          <button
            onClick={() => setColor("purple")}
            className="flex-shrink-0 outline-none px-4 py-1 rounded-full text-white shadow-lg bg-purple-500 hover:scale-105 transition-transform"
            style={{ backgroundColor: "purple" }}
          >
            Purple
          </button>
          <button
            onClick={() => setColor("orange")}
            className="flex-shrink-0 outline-none px-4 py-1 rounded-full text-white shadow-lg bg-orange-500 hover:scale-105 transition-transform"
            style={{ backgroundColor: "orange" }}
          >
            Orange
          </button>
          <button
            onClick={() => setColor("grey")}
            className="flex-shrink-0 outline-none px-4 py-1 rounded-full text-white shadow-lg bg-gray-500 hover:scale-105 transition-transform"
            style={{ backgroundColor: "grey" }}
          >
            Grey
          </button>
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="flex-shrink-0 w-10 h-10 rounded-full cursor-pointer"
            title="Choose a custom color"
          />
          <button
            onClick={() => setColor("olive")}
            className="flex-shrink-0 outline-none px-4 py-1 rounded-full text-white shadow-lg bg-slate-700 hover:scale-105 transition-transform"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  )
}

export default App

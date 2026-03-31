import { useState } from "react";
import "./App.css";

function App() {
  const [color, setColor] = useState("white");

  return (
    <>
      <div className="w-full h-screen" style={{ backgroundColor: color }}>
        <div className="  fixed  ml-73  bottom-10 p-2 bg-white text-white  rounded-2xl ">
          <button
            onClick={() => setColor("red")}
            className=" shadow-md  px-6 py-2 rounded-3xl h-10 bg-red-600"
          >
            red
          </button>

          <button
            onClick={() => setColor("green")}
            className=" shadow-md px-6 py-2 ml-2 h-10 rounded-3xl bg-green-600"
          >
            green
          </button>

          <button
            onClick={() => setColor("white")}
            className=" shadow-md px-6 py-2 ml-2 h-10 text-black rounded-3xl bg-white"
          >
            white
          </button>

          <button
            onClick={() => setColor("yellow")}
            className=" shadow-md px-6 py-2 ml-2 h-10 rounded-3xl text-black bg-yellow-400"
          >
            yellow
          </button>

          <button
            onClick={() => setColor("blue")}
            className="shadow-md px-6 py-2 ml-2 h-10 rounded-3xl bg-blue-600"
          >
            blue
          </button>

          <button
            onClick={() => setColor("gray")}
            className=" shadow-md px-6 py-2  ml-2 h-10 rounded-3xl bg-gray-400 "
          >
            grey
          </button>

          <button
            onClick={() => setColor("pink")}
            className=" shadow-md px-6 py-2 ml-2 h-10 rounded-3xl bg-pink-300"
          >
            pink
          </button>

          <button
            onClick={() => setColor("purple")}
            className=" shadow-md px-6 py-2 ml-2 h-10 rounded-3xl bg-purple-700"
          >
            purple
          </button>

          <button
            onClick={() => setColor("#87CEEB")}
            className=" shadow-md px-6 py-2 ml-2 h-10 rounded-3xl text-black bg-sky-200 "
          >
            lavender
          </button>

          <button
            onClick={() => setColor("black")}
            className=" shadow-md px-6 py-2 ml-2 h-10 rounded-3xl bg-black"
          >
            black
          </button>
        </div>
      </div>
    </>
  );
}

export default App;

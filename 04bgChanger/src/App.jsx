import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [Color, setColor] = useState("olive");

  return (
    <>
      <div
        className="fixed inset-0 duration-500"
        style={{ backgroundColor: Color }}
      >
        <div className="w-full fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
          <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-4xl">
            <button
            onClick={()=>(setColor("red"))
            }
              className="outline-none px-4 py-1  rounded-full"
              style={{ backgroundColor: "red" }}
            >
              RED
            </button>
            <button  
            onClick={()=>(setColor("green"))
            }
              className="outline-none px-4 py-1  rounded-full"
              style={{ backgroundColor: "green" }}
            >
              Green
            </button>
            <button
            onClick={()=>(setColor("blue"))
            }
              className="outline-none px-4 py-1  rounded-full"
              style={{ backgroundColor: "blue" }}
            >
              Blue
            </button>
            <button
            onClick={()=>(setColor("olive"))
            }
              className="outline-none px-4 py-1  rounded-full"
              style={{ backgroundColor: "olive" }}
            >
              olive
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;

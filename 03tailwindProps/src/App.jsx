import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Cards from "./components/cards";
function App() {
  return (
    <>
      <h1 className="bg-green-400 text-black p-2 rounded-xl">Tailwind</h1>
      <Cards title='Suraj' headerName='Lorem ipsum dolor' text='Hi My name is Suraj'/>
      <Cards title='Akash' headerName='Lorem ipsum Rupess' text='Hi My name is Akash '/>
    </>
  );
}

export default App;

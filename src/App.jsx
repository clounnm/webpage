import { useState } from "react";
import "./App.css";

function Header() {
  return (
    <div className="flex items-center w-screen h-19 bluegr">
      <h1 className=" text-2xl ml-10 text-black-900 text-white cursor-progress hover:scale-85 transform transition duration-300">
        <i>Clounnm</i>
      </h1>
    </div>
  );
}

function Nav() {
  return (
    <div className="bg-gray-300 flex items-center w-screen">
      <a href="https://www.tiktok.com/@clounnm?_r=1">
        <button className="ml-10 text-xl underline text-blue-400 cursor-grabbing hover:scale-85 transform transition duration-300">
          TT
        </button>
      </a>
      <a href="https://web.telegram.org/a/#1394511895">
        <button className="ml-10 text-xl underline text-blue-400 cursor-grabbing hover:scale-85 transform transition duration-300">
          TG
        </button>
      </a>
    </div>
  );
}

function Main() {
  return (
    <div className="flex w-screen h-auto justify-center items-center metallic">
      <div className="w-auto h-auto">
        <img className=" w-screen max-w-2xl" src="./img6.jpg" />
        <img className=" w-screen max-w-2xl" src="./img2.jpg" />
        <img className=" w-screen max-w-2xl" src="./img3.jpg" />
        <img className=" w-screen max-w-2xl" src="./img4.jpg" />
        <img className=" w-screen max-w-2xl" src="./img5.jpg" />
        <img className=" w-screen max-w-2xl" src="./img1.jpg" />
      </div>
    </div>
  );
}

function App() {
  return (
    <>
      <Header />
      <Nav />
      <Main />
    </>
  );
}

export default App;

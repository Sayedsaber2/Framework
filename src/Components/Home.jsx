import React from "react";
import logo from "./../assets/avataaars.svg";
export default function Home() {
  return (
    <>
      <div className="bg-[#1abc9c] text-white py-10">
        <div className=" flex justify-center items-center">
          <div>
            <img src={logo} alt="logo" className="w-60 mx-auto mb-6" />
            <h2 className="text-center uppercase font-bold text-4xl mb-3">start Framework</h2>
            <div className="flex justify-center items-center mb-3">
              <div className="h-1 w-20 bg-white me-3"></div>
              <i className="fa-solid fa-star"></i>
              <div className="h-1 w-20 bg-white ms-3"></div>
            </div>
            <p className="mb-9">Graphic Artist - Web Designer - Illustrator</p>
          </div>
        </div>
      </div>
    </>
  );
}

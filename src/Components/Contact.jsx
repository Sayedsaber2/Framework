import React from "react";

export default function Contact() {
  return (
    <>
      <div className="flex justify-center items-center flex-col py-9">
        <h2 className="text-gray-700 text-center uppercase font-bold text-4xl mb-3">
          conatct section
        </h2>
        <div className="flex justify-center items-center mb-3">
          <div className="h-1 w-20 bg-gray-700 me-3"></div>
          <i className=" text-gray-700 fa-solid fa-star"></i>
          <div className="h-1 w-20 bg-gray-700 ms-3"></div>
        </div>
        <form className="w-full max-w-2xl">
          <div className="space-y-6">

          
          <div className="relative">
            <input
              type="text"
              placeholder="userName"
              className=" peer text-sm w-full border-0 py-3 px-2 rounded-s-sm rounded-e-sm border-b border-gray-400 focus:outline-none mb-3"
               id="user"
            />
            <label
              htmlFor="user"
              className="text-sm opacity-0 transition-all duration-400 left-2  absolute peer-not-placeholder-shown:opacity-100
                    peer-not-placeholder-shown:-top-2
                    peer-not-placeholder-shown:text-sm text-[#1abc9c] ease-in"
            >
              userName :
            </label>
            
          </div>
          <div className="relative">
            <input
              type="text"
              placeholder="useAge"
              className=" peer text-sm w-full border-0 py-3 px-2 rounded-s-sm rounded-e-sm border-b border-gray-400 focus:outline-none mb-3"
               id="age"
            />
            <label
              htmlFor="age"
              className="text-sm opacity-0 transition-all duration-300 left-2  absolute peer-not-placeholder-shown:opacity-100
                    peer-not-placeholder-shown:-top-2
                    peer-not-placeholder-shown:text-sm text-[#1abc9c]"
            >
              userAge :
            </label>
            
          </div>
          <div className="relative">
            <input
              type="text"
              placeholder="userEmail"
              className=" peer text-sm w-full border-0 py-3 px-2 rounded-s-sm rounded-e-sm border-b border-gray-400 focus:outline-none mb-3"
               id="email"
            />
            <label
              htmlFor="email"
              className="text-sm opacity-0 transition-all duration-300 left-2  absolute peer-not-placeholder-shown:opacity-100
                    peer-not-placeholder-shown:-top-2
                    peer-not-placeholder-shown:text-sm text-[#1abc9c]"
            >
              userEmail :
            </label>
            
          </div>
          <div className="relative">
            <input
              type="text"
              placeholder="userPassword"
              className=" peer text-sm w-full border-0 py-3 px-2 rounded-s-sm rounded-e-sm border-b border-gray-400 focus:outline-none mb-3"
               id="password"
            />
            <label
              htmlFor="password"
              className="text-sm opacity-0 transition-all duration-300 left-2  absolute peer-not-placeholder-shown:opacity-100
                    peer-not-placeholder-shown:-top-2
                    peer-not-placeholder-shown:text-sm text-[#1abc9c]"
            >
              userPassword :
            </label>
            
          </div>
          </div>
          <button className=" cursor-pointer text-white py-2 px-3 bg-[#1abc9c] rounded-md"> send message</button>
        </form>
      </div>
    </>
  );
}

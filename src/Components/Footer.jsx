import React from "react";

export default function Footer() {
  return (
    <>
      <footer className="bg-[#2c3e50] text-white p-20">     
        <div className="container">
          <div className="grid sm:grid-cols-3 text-center ">
            <div className="card">
              <h3 className="font-bold text-2xl">LOCATION</h3>
              <p className="py-4">2215 John Daniel Drive</p>
              <p>Clark, MO 65243</p>
            </div>
            <div className="card"> 
              <h3 className="font-bold text-3xl tracking-wide">AROUND THE WEB</h3>
              <div className="icons flex justify-center gap-3 ">
                <div className="w-10 h-10 border border-white rounded-full flex justify-center items-center text-center mt-4 mx-0">
                  <i className="fa-brands fa-facebook text-xl cursor-pointer"></i>
                </div>
                <div className="w-10 h-10 border border-white rounded-full flex justify-center items-center text-center mt-4 mx-0">
                  <i className="fa-brands fa-twitter text-xl cursor-pointer"></i>
                </div>
                <div className="w-10 h-10 border border-white rounded-full flex justify-center items-center text-center mt-4 mx-0">
                  <i className="fa-brands fa-linkedin-in text-xl cursor-pointer"></i>
                </div>
                <div className="w-10 h-10 border  border-white rounded-full flex justify-center items-center text-center mt-4 mx-0 ">
                  <i className="fa-solid fa-globe text-xl cursor-pointer"></i>
                </div>
              </div>
            </div>
            <div className="card">
              <h3 className="font-bold text-2xl mb-2">ABOUT FREELANCER</h3>
              <p> Freelance is a free to use, licensed Bootstrap theme created by Route </p>
            </div>
          </div>
        </div>
      </footer>
<div className="bg-[#1a252f] text-white text-center py-5">
          <p>Copyright © Your Website 2026</p>
        </div>
    </>
  );
}

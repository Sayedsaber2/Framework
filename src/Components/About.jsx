import React from "react";

export default function About() {
  return (
    <>
      <div className="bg-[#1abc9c] text-white py-55">
        <h2 className="text-center uppercase font-bold text-4xl mb-5">
          about component
        </h2>
        <div className="flex justify-center items-center mb-3">
          <div className="h-1 w-20 bg-white me-4"></div>
          <i className="fa-solid fa-star"></i>
          <div className="h-1 w-20 bg-white ms-4"></div>
        </div>
        <div className="container">
          <div className="grid sm:grid-cols-6">
            <div className="sm:px-9 sm:col-span-3">
              <p>
                Freelancer is a free bootstrap theme created by Route. The
                download includes the complete source files including HTML, CSS,
                and JavaScript as well as optional SASS stylesheets for easy
                customization.
              </p>
            </div>
            <div className=" sm:px-9 sm:col-span-3">
              <p>
                Freelancer is a free bootstrap theme created by Route. The
                download includes the complete source files including HTML, CSS,
                and JavaScript as well as optional SASS stylesheets for easy
                customization.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

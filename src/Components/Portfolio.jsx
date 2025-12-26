import React, { useState } from "react";
import background1 from "./../assets/poert1.png";
import background2 from "./../assets/port2.png";
import background3 from "./../assets/port3.png";
export default function Portfolio() {
  const imge=[background1,background2,background3,background1,background2,background3]
  const [selectedImg, setSelectedImg] = useState(null)
  return (
    <>
      <div className="flex justify-center items-center flex-col py-9">
        <h2 className="text-gray-700 text-center uppercase font-bold text-4xl mb-3">
          portfolio component
        </h2>
        <div className="flex justify-center items-center mb-3">
          <div className="h-1 w-20 bg-gray-700 me-3"></div>
          <i className=" text-gray-700 fa-solid fa-star"></i>
          <div className="h-1 w-20 bg-gray-700 ms-3"></div>
        </div>
        <div className="container">
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            {imge.map((img,index)=>(

              <div onClick={()=>setSelectedImg(img)} key={index} className="overflow-hidden relative rounded-2xl group">
              <img
                src={img}
                className="w-full rounded-2xl"
                alt="background"
              />
              <div className="absolute bg-[#1abc9c] top-0 bottom-0 end-0 start-0 opacity-0 cursor-pointer group-hover:opacity-90 duration-700 flex items-center justify-center">
                <i className="text-white fa-solid fa-plus text-7xl"></i>
              </div>
            </div>
            ))}
          </div>
        </div>
      </div>

{selectedImg&&<div  
onClick={()=>setSelectedImg(null)}
className=" fixed flex justify-center inset-0 items-center bg-blue-600/25 z-999" >
        <img onClick={(e)=>e.stopPropagation()} className="max-w-[40%]" src={selectedImg} alt="img" />
         </div>}
      
    </>
  );
}

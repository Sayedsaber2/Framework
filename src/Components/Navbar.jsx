import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scroll, setScroll] = useState(false);
  useEffect(() => {
    function scrolled() {
      if (window.scrollY > 1) {
        setScroll(true);
      } else {
        setScroll(false);
      }
    }
    window.addEventListener("scroll", scrolled);
    return () => {
      window.removeEventListener("scroll", scrolled);
    };
  }, []);
  return (
    <>
      <nav className=" fixed top-0 left-0 w-full z-50 text-white bg-gray-700 px-5 sm:px-0">
        <div className=" container ">
          <div
            className={`uppercase flex justify-between items-center transition-all duration-500
  ${scroll ? "py-3" : "py-6"}`}
          >
            <h2 className=" text-4xl font-bold">
              <NavLink to={"/"} end>
                Start Framework
              </NavLink>
            </h2>
            <div className=" order-first sm:order-0">
              <ul className=" sm:flex gap-9 hidden font-bold">
                <li>
                  <NavLink
                    className={({ isActive }) =>
                      isActive ? "bg-[#1abc9c] p-3 rounded-lg " : ""
                    }
                    to={"/about"}
                  >
                    About
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    className={({ isActive }) =>
                      isActive ? "bg-[#1abc9c] p-3 rounded-lg" : ""
                    }
                    to={"/portfolio"}
                  >
                    portfolio
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    className={({ isActive }) =>
                      isActive ? "bg-[#1abc9c] p-3 rounded-lg" : ""
                    }
                    to={"/contact"}
                  >
                    contact
                  </NavLink>
                </li>
              </ul>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6 sm:hidden block cursor-pointer"
                onClick={() => setOpen(!open)}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              </svg>
            </div>
          </div>
          {open && (
            <ul className=" space-y-3 py-7 font-bold">
              <li>
                <NavLink
                onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    isActive ? "bg-[#1abc9c] p-2 rounded-lg " : ""
                  }
                  to={"/about"}
                >
                  About
                </NavLink>
              </li>
              <li>
                <NavLink
                onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    isActive ? "bg-[#1abc9c] p-2 rounded-lg " : ""
                  }
                  to={"/portfolio"}
                >
                  portfolio
                </NavLink>
              </li>
              <li>
                <NavLink
                onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    isActive ? "bg-[#1abc9c] p-2 rounded-lg " : ""
                  }
                  to={"/contact"}
                >
                  contact
                </NavLink>
              </li>
            </ul>
          )}
        </div>
      </nav>
    </>
  );
}

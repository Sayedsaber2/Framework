import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import { Outlet } from 'react-router-dom' 

export default function Layout() {
  return <>
  <div className='flex flex-col'>
  <Navbar/>
  <div className="grow pt-21">
  <Outlet></Outlet>
  </div>
  <Footer/>
  </div>
  </>
}

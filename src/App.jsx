import React from 'react'
import { Children } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Components/Layout'
import Home from './Components/Home'
import About from './Components/About'
import Portfolio from './Components/Portfolio'
import Contact from './Components/Contact'
import Notfound from './Notfound'
import '@fortawesome/fontawesome-free/css/all.min.css'

const routers= createBrowserRouter([
    {path:'',element:<Layout/>,children:[
      {index:true,element:<Home/>},
      {path:'about',element:<About/>},
      {path:'portfolio',element:<Portfolio/>},
      {path:'contact',element:<Contact/>},
      {path:'*',element:<Notfound/>},
    ]}
])
export default function App() {
  return<>
  <RouterProvider router={routers}></RouterProvider>
  </>
}

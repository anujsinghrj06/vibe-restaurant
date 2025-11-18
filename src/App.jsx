import React, { lazy, Suspense } from 'react'
import Home from './Components/Home';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Contact from './Components/Contact';
import Layout from './Components/Layout';
import ResturantMenu from './Components/ResturantMenu';

const About = lazy(()=> import("./Components/About"))

const route = createBrowserRouter([
  {
    path: '/',
    element: <Layout/>,
    children : [

      {
        path:"/",
        element:<Home/>
      },
      {
        path: '/about',
        element: <Suspense fallback={<h1>loding...</h1>}>
          <About />
          </Suspense>
      },
      {
        path: "/contact us",
        element:<Contact />

      },
      {
        path:"restaurant/:resId",
       element:<ResturantMenu/>
      },
    ],

  },
  
])
const App = () => {

  return <RouterProvider router={route} />

}


export default App

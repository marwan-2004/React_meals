import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Components/Layout/Layout'
import Meals from './Components/Meals'
import MealDetails from './Components/mealDetails/mealDetails';
import NotFound from './Components/NotFound/NotFound'

function App() {
  let route=createBrowserRouter([
  {
    path: "",
    element: <Layout />,
    children: [
      { index: true, element: <Meals /> },
      { path: "meals", element: <Meals /> },

      { path: "mealdetails/:id", element: <MealDetails /> },

      { path: "*", element: <NotFound /> },
    ],
  },
]);

  

  return (
    <>
      <RouterProvider router={route}></RouterProvider>
    </>
  )
}

export default App

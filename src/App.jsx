import React from 'react'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router'
import Home from './pages/Home'
import Register from './pages/Register'
import { ToastContainer } from 'react-toastify';
import Login from './pages/Login';

const App = () => {

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
      </Route>
    )
  )

  return (
    <>
      <ToastContainer theme='colored' />
      <RouterProvider router={router} />
    </>
  )
}

export default App

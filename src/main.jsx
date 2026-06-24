import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {  RouterProvider } from 'react-router-dom'
import router from './routes/AppRoutes.jsx'
import { AuthProvider } from './context/AuthContext.jsx'

createRoot(document.getElementById('root')).render(
  
  // <BrowserRouter>
  //   <AuthProvider>
  //     <App></App>
  //   </AuthProvider>
  // </BrowserRouter>

 <AuthProvider>
  <RouterProvider router={router}>
    <App></App>
  </RouterProvider>
 </AuthProvider>
)

import React from 'react'
import Home from './components/Home'
import Basic_Tee from './pages/men/Basic_Tee'
import Basic_Drop_Tee from './pages/men/Basic_Drop_Tee'
import Basic_Fullsleeve from './pages/men/Basic_Fullsleeve'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AppLayout from './AppLayout'

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>

          <Route path='/' element={<AppLayout />}>
            <Route path="/" element={<Home />}></Route>
            <Route path="/men-basic-tee" element={<Basic_Tee />}></Route>
            <Route path="/men-basic-drop-tee" element={<Basic_Drop_Tee />}></Route>
            <Route path="/men-basic-full-tee" element={<Basic_Fullsleeve />}></Route>
          </Route>
        </Routes>
      </BrowserRouter>
    
    </>
  )
}

export default App

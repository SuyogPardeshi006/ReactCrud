import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import "bootstrap/dist/css/bootstrap.min.css"
import {Home,Create,Read,Update,Delete} from './Linking'
import './app.css'
function App() {
 

  return (
    <>
    <BrowserRouter>
    
    <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/create" element={<Create/>}/>
            <Route path="/read/:id" element={<Read/>}/>
            <Route path="/update/:id" element={<Update/>}/>
            <Route path="/delete/:id" element={<Delete/>}/>
    </Routes>
    </BrowserRouter>
     
    </>
  )
}

export default App

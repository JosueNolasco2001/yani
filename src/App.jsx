import { useState } from 'react'
import { BrowserRouter, HashRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/landingpage.jsx";



import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Routes>
           

        <Route path="/" element={<Landing />}></Route>
   


      </Routes></BrowserRouter>

    </>
  )
}

export default App

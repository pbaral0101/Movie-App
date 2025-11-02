import React from 'react'
import Navbar from './Component/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Movies from './Pages/Movies'
import SinglePage from './Pages/SinglePage'
import Genresapp from './Pages/Genresapp'
import Aboutapp from './Pages/Aboutapp'
import Banner from './Component/Banner'
import Homepage from './Pages/Homepage'
import SignIn from './Pages/SignIn'
import SignUp from './Pages/Signup'



const App = () => {
  return (
    <div>
      <Navbar />
      
      <Routes>
        <Route path="/" element={<Homepage/>}/>
        <Route path="/movies" element={<Movies/>}/>
        <Route path="/singlePage/:id" element={<SinglePage/>}/>
        <Route path ="/genres" element={<Genresapp/>}/>
        <Route path="/about" element={<Aboutapp/>}/>
        <Route path="/signin" element={<SignIn/>}/>
        <Route path="/signup" element={<SignUp/>}/>
      
      </Routes>
    </div>
  )
}

export default App

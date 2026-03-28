import { BrowserRouter, Routes, Route } from "react-router-dom";
import React from 'react'
import Login from './pages/Auth/Login'
import Register from './pages/Auth/Register'
import Feed from "./pages/feed/feed";
import Profile from "./pages/profile/Profile";
import CreatePost from "./pages/post/CreatePost";


function App() {

  return (
    <>
     <BrowserRouter>
     <Routes>
      <Route path='/' element={<Register/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/feed' element={<Feed/>}></Route>
      <Route path='/profile' element={<Profile/>}></Route>
      <Route path="/create" element={<CreatePost/>}></Route>
     </Routes>
     </BrowserRouter>
    </>
  )
}

export default App

import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar/Navbar'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './components/Home/Home'
import Contact from './pages/Contact/Contact'
import Bio from './pages/Bio/Bio'
import Gallery from './pages/Gallery/Gallery'
import Blog from './pages/Blog/Blog'
import Login from './admin/Login'
import AdminGallery from './admin/AdminGallery'
import UpdateBlog from './admin/UpdateBlog'
import AddBlogs from './admin/AddBlogs'
import BlogPost from './components/BlogPost/BlogPost'
import { useEffect } from 'react'




const App = () => {
  useEffect(() => {
    localStorage.getItem('id') && 
    localStorage.getItem('token')
  })

  return (
    
      <div>
        <Router>
        <Navbar />

        <Routes>
          <Route exact path='/' element={<Home />} /> 
          <Route exact path='/contact' element={<Contact/>} />
          <Route exact path='/bio' element={<Bio/>} />
          <Route exact path='/gallery' element={<Gallery/>} />
          <Route exact path='/blog' element={<Blog/>} />
          <Route exact path='/contact' element={<Contact />} />

        
          <Route path='/login' element={<Login />} />
          <Route path='/add-blog' element={<AddBlogs />} />
          <Route path='/update-blog/:id' element={<UpdateBlog />} />
          <Route path='/view-blog/:id' element={<BlogPost />} />
        </Routes>
        </Router>
      </div>
   
  )
}

export default App

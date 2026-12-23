import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { MdOutlineSegment } from 'react-icons/md'
import { useState, useEffect } from 'react'
import { useAuth0 } from "@auth0/auth0-react";
import './Nav.css'


const Navbar = () => {
    const { logout } = useAuth0()
   
    const navigate = useNavigate()
    const links = [
        {
            title: 'Home',
            link: '/',
        },
        {
            title: 'Gallery',
            link: '/gallery',
        },
        {
            title: 'Bio',
            link: '/bio',
        },
        {
            title: 'Blog',
            link: '/blog',
        },
        {
            title: 'Contact',
            link: '/contact',
        },
       
    ]

    const [isLoggedIn, setIsLoggedIn] = useState(false)
    const [MobileNav, setMobileNav] = useState('hidden')   
    const [scrolled, setScrolled] = useState(false);
    const [page, setPage] = useState(1);

    useEffect(() => {
        // Check if token exists in localStorage 
        setIsLoggedIn(localStorage.getItem('token') !== null) })

    const handleLogout = () => {
        localStorage.removeItem('token')
        
        logout({ returnTo: window.location.origin }) 
        setIsLoggedIn(false)
       
    }


    return (
     <>

      
      <nav className="navstyle">
      <div onClick={()=>navigate('/')} className='header'>
       NEHA GAWDE
        <span className='header2'>PHOTOGRAPHER</span>
      </div>
      <div style={{display:"flex",gap:32,alignItems:"center"}}>
        {links.map((items, i)=>(
          <Link to ={items.link}  onClick={()=>setPage(i.toLowerCase().replace(" ",""))}
            className='menu'
            onMouseEnter={e=>e.target.style.color="#1a1610"}
            onMouseLeave={e=>e.target.style.color="#5a5248"} key={i}>{items.title}</Link>
        ))}
     

       
            {isLoggedIn && (
                <div>
                
                        
                <button className='menu' onClick={handleLogout}>
                            Log Out
                </button>
                   
                    </div>
                ) }
         </div>

    </nav>
    </>
  )
}

export default Navbar
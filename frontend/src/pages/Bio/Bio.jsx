import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import './Bio.css'

const Bio = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false)
    const [edit, setEdit] = useState(false)

    const [bio, setBio] = useState(localStorage.getItem("bio") ||
                      "Specialising in architectural and interior photography across India and the Middle East. With over a decade of experience, the work is driven by a deep fascination with how light reveals the geometry of built spaces.");


    const [bio2, setBio2] = useState(localStorage.getItem("bio2") ||
                      "Working with architects, interior designers, real estate developers and hospitality brands. Every project begins with understanding the story the space is trying to tell.");

    useEffect(() => {
            // Check if token exists in localStorage 
            setIsLoggedIn(localStorage.getItem('token') !== null) })

    return (
        <>
        <div className='css1'>
            <div className='css2'>
                <div className='css3'>
                    <div className='css4'>
                        <div className='css5'>
                            ◎
                        </div>
                        <div className='css6'>
                            PROFILE PHOTO
                        </div>
                    </div>
                </div>
                <div className='css7'>
                    <div className='css8'>
                        ABOUT
                    </div>
                <h1 className='name'>Neha Gawde</h1>
                <div className='header'>
                    ARCHITECTURAL PHOTOGRAPHER · MUMBAI
                </div>
               


                {edit ? (
    <>
        <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
        />

        <textarea
            value={bio2}
            onChange={(e) => setBio2(e.target.value)}
        />
    </>
) : (
    <>
        <p className='pinfo'>{bio}</p>
        <p className='pinfo2'>{bio2}</p>
    </>
)}




                {isLoggedIn && (
    <div>
        {edit ? (
            <button
                onClick={() => {
                    localStorage.setItem('bio', bio);
                    localStorage.setItem('bio2', bio2);
                    setEdit(false);
                }}
            >
                Save
            </button>
        ) : (
            <button
                onClick={() => setEdit(true)}
            >
                Edit
            </button>
        )}
    </div>
)}
                
               
                </div>
            


        </div>
        
       </div>
       </>
)
}

export default Bio
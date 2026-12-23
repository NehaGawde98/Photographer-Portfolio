import React from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import { useEffect, useState } from 'react' 
import { FaEdit } from 'react-icons/fa'
import { MdOutlineDelete } from 'react-icons/md'
import './BlogPost.css'

const BlogPost = ({ post, onClose, onDelete}) => {
    const {id} = useParams()
   
    const [Data, setData] = useState(null)
  
   const [isLoggedIn, setIsLoggedIn] = useState(false)
  

  const navigate = useNavigate()

  useEffect(() => {
   
  setIsLoggedIn(localStorage.getItem('token') !== null) })
 


const deleteBlog = async () => {
  const response = await axios.delete(
    'http://localhost:5000/api/v1/delete-blog',
    {
      headers: {
        id: post._id
      }
    }
  );

  alert(response.data.message);

  onDelete(post._id);
}

  

  const headers =  {     
    id: localStorage.getItem('id'),
    blog_id: id,
  }

  return (
  
    
      
    <div className="modal-overlay">
      <div className="modal-content">
 
        <button
          className="close-btn"
          onClick={onClose}
        >
          ✕
        </button>
 
        <h1>{post.title}</h1>
 
        <p>
          {post.date} • {post.readTime}
        </p>
 
        <div className="post-body">
          
          <p>
            {post.excerpt}
          </p>
        </div>

        {isLoggedIn && (
          <>
            <div className='flex items-center justify-between mt-8 lg:mt-0'>
              
              <Link 
              to={`/update-blog/${post._id}`}
              className='bg-white rounded p-3 lg:rounded-full text-2xl lg:text-2xl flex items-center justify-center'
              > 
                <FaEdit /> {''}
                <span className='ms-4 block'>Edit Blog</span>
              </Link>
               <button className='text-red-500 rounded lg:rounded-full text-2xl lg:text-2xl p-3 bg-white flex items-baseline justify-center'
               onClick={deleteBlog}
             >
                <MdOutlineDelete />
                <span className='ms-4 block'>Delete Blog</span>
              </button>
              </div>
           </>
        )}
 
      </div>
    </div>
  
    )} 

    
   
    
 
export default BlogPost
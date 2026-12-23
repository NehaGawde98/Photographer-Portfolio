import React from 'react'
import axios from 'axios'
import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

const UpdateBlog = () => {
    const [Data, setData] = useState({ 
                blog_id: '',
                category: '',
                readTime: '',
                date : '',
                title : '',
                excerpt: '',
                featured: false, 
                tags: '',
        })
    

    

    const navigate = useNavigate()

    const {id} = useParams()
    const headers = {id: id};

    const change = (e) => {
    const { name, value, type, checked } = e.target;

    setData({
        ...Data,
        [name] : type === 'checkbox' ? checked : value
    });
};
    
        const submit = async () => {
            
    
        try {
            if (
                Data.blog_id === '' ||
            Data.category === '' ||
            Data.readTime === '' ||
            Data.date === '' ||
            Data.title === '' ||
            Data.excerpt === ''  ||
            Data.featured === '' ||
            Data.tags === ''
            ) {
                alert('All fields are required')
            }
            else {
                    const response = await axios.put('http://localhost:5000/api/v1/update-blog', Data, 
                        {headers}
                    )
                    console.log(response.data)
                    
                    navigate('/blog')
            
            
                setData ({
                    blog_id: '',
            category: '',
            readTime: '',
            date : '',
            title : '',
            excerpt: '',
            featured: '', 
            tags: ''
                })
                //console.log(Data)
                alert(response.data.message)
                // navigate(`/view-blog/${id}`)
                navigate('/blog')
            }
        }
        catch(error)
        {
        console.error(error.response.data.message)
    }
   
        }

        useEffect(() => {
            
            const fetch = async() => {
               const response = await axios.get(`http://localhost:5000/api/v1/get-blog-by-id/${id}`)
             setData(response.data.data)
             if (!Data) {return <div>Loading...</div>;}
           }
           fetch()
         }, [] )

  return (
    <div className='bg-[#f5f0e8] flex justify-center items-center' 
    style={{ minHeight: '100vh' }}>
        <div className='container p-4'>
            <h1 className='text-2xl text-[#black] text-center font-semibold'>Update Your Blog Here...</h1>
            <div className='container p-5 border-2 border-gray-400 rounded-md shadow-lg'>

            <div className='grid grid-cols-[400px_1fr] gap-4 items-center-3'>
                <label 
                htmlFor='blogid'
                className='font-medium text-[#666] px-10'>Add Blog ID</label>
                <input 
                    className="w-full max-w-xl border border-gray-300 rounded-md px-3 py-2"
                    id="blogid"
                    type="number"
                    placeholder='Enter blog id'
                    name='blog_id'
                    required
                    onChange={change}
                    value={Data.blog_id}
                />
            </div>

            <div className='grid grid-cols-[400px_1fr] gap-4 items-center-3'>
                <label 
                htmlFor='category'
                className='form-label text-[#666] px-10'>Add Category Name</label>
                <input 
                    className="w-full max-w-xl border border-gray-300 rounded-md px-3 py-2"
                    id="category"
                    type="text"
                    placeholder="Enter category name"
                    name="category"
                    required
                    onChange={change}
                    value={Data.category}
                />  
            </div>

            <div className='grid grid-cols-[400px_1fr] gap-4 items-center-3'>
                <label 
                htmlFor='readTime'
                className='form-label text-[#666] px-10'>Add Read Time</label>
                <input 
                    className="w-full max-w-xl border border-gray-300 rounded-md px-3 py-2"
                    id="readTime"
                    type="text"
                    placeholder="Enter read time for this post"
                    name="readTime"
                    required
                    onChange={change}
                    value={Data.readTime}
                />     
            </div>

            <div className='grid grid-cols-[400px_1fr] gap-4 items-center-3'>
                <label 
                htmlFor='blogdate'
                className='form-label text-[#666] px-10'>Add Date</label>      
                <input 
                    className="w-full max-w-xl border border-gray-300 rounded-md px-3 py-2"
                    id="blogdate"
                    type="date"
                    placeholder="Enter date"
                    name="date"
                    required
                    onChange={change}
                    value={Data.date}
                /> 
            </div> 

            <div className='grid grid-cols-[400px_1fr] gap-4 items-center-3'>
                <label 
                htmlFor='title'
                className='form-label text-[#666] px-10'>Add Blog title</label>      
                <input 
                    className="w-full max-w-xl border border-gray-300 rounded-md px-3 py-2"
                    id="title"
                    type="text"
                    placeholder="Enter blog title"
                    name="title"
                    required
                    onChange={change}
                    value={Data.title}
                />  
            </div>

            <div className='grid grid-cols-[400px_1fr] gap-4 items-center-3'>
                <label 
                htmlFor='excerpt'
                className='form-label text-[#666] px-10'>Add Blog excerpt</label>      
                <textarea 
                    className="w-full max-w-xl border border-gray-300 rounded-md px-3 py-2 resize-y"
                    id="excerpt"
                    type="text"
                    rows={4}
                    placeholder="Enter Blog excerpt"
                    name="excerpt"
                    required
                    onChange={change}
                    value={Data.excerpt}
                />  
            </div>

            <div className='grid grid-cols-[400px_1fr] gap-4 items-center-3'>
                <label 
                htmlFor='featured'
                className='form-label text-[#666] px-10'>Is Blog featured ?</label>      
                <input 
                    className="max-w-xs border border-gray-300 rounded-md"
                    id="featured"
                    type="checkbox"
                    placeholder="Is Blog featured"
                    name="featured"
                    onChange={change}
                    checked={Data.featured}
                />  
            </div>

            <div className='grid grid-cols-[400px_1fr] gap-4 items-center-3'>
                <label 
                htmlFor='tags'
                className='form-label text-[#666] px-10'>Enter tags</label>      
                <input 
                    className="w-full max-w-xl border border-gray-300 rounded-md px-3 py-2"
                    id="tags"
                    type="text"
                    placeholder="Enter tags"
                    name="tags"
                    required
                    onChange={change}
                    value={Data.tags}
                />  
            </div>

            <div> 
                <button className='px-6 py-3 bg-[#4a3e38] text-white rounded-md hover:bg-[#2c2420] border border-black transition' onClick={submit}>Update Blog</button>
            </div>                 
            </div>
        </div>
   </div>
  )
}

export default UpdateBlog
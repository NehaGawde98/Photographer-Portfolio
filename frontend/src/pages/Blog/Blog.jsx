import React, { useState, useEffect} from "react";
import { useNavigate } from 'react-router-dom'
import "./Blog.css";
import BlogPost from '../../components/BlogPost/BlogPost';
import axios from 'axios';

const Blog = ({ setPage, setBlogPost }) => {
  const [allBlogs, setAllBlogs] = useState([]);
  const [hovered, setHovered] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/v1/blog');
        setAllBlogs(response.data.data) 
      
      } catch (error) {
        console.error('Error fetching books:', error)
       
      }
    }
    fetchBlogs()
  }, [])

useEffect(() => {
            // Check if token exists in localStorage 
            setIsLoggedIn(localStorage.getItem('token') !== null) })

if (allBlogs.length === 0) {
  return (
    <div className="blog-page">
      <h2>Loading blogs...</h2>
    </div>
  );
}

  // const featuredPost = allBlogs[0];
  // const otherPosts = allBlogs.slice(1);

const featuredPost = allBlogs.find(blog => blog.featured === true);
const otherPosts = allBlogs.filter(blog => blog.featured !== true);
  

const openPost = (blog) => {
  setSelectedPost(blog);
};

const closePost = () => {
  setSelectedPost(null);
};

const deleteBlogFromList = (deletedId) => {
  setAllBlogs(prev =>
    prev.filter(blog => blog._id !== deletedId)
  );

  setSelectedPost(null);
};

const truncateText = (text, wordLimit) => {

if (!text) return '';

const words = text.split(' ');

if (words.length <= wordLimit) return text;

return words.slice(0, wordLimit).join(' ') + '...';
};

  return (
    <div className="blog-page">
      {/* Hero Section */}
      <section className="hero">
        <span className="hero-label">JOURNAL</span>
        <h1>Behind the Frame</h1>
        <p>
          Stories, process notes, gear thoughts, and honest takes from a decade behind the lens.
        </p>
        

      </section>
<div className="addparent">
      {isLoggedIn && (
                    <div>
                        <button className="addbg" onClick={() => navigate('/add-blog')}>
                            Add Blogs
                        </button>
                        </div>
                   
) }
</div>
      {/* Featured Post */}
    <div className="featured-post">
        <div className="featured-image">
          <span>FEATURED</span>
        </div>

        <div className="featured-content">
          <p className="meta">
            {featuredPost?.date} • {featuredPost.readTime}
          </p>

          <h2>{featuredPost?.title}</h2>

          <p>{featuredPost?.excerpt}</p>

          <div className="tags">
            {featuredPost?.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>

          <button onClick={() => openPost(featuredPost)}>Read Full Article →</button>
        </div>
      </div>

      {/* Blog Grid */}
       <section className="blog-grid">
  {otherPosts.map((blog) => (
    <div
      key={blog.blog_id}
      className="blog-card"
      onClick={() => openPost(blog)
       
      }
    >
      <div className="card-image">
        <span>{blog.category}</span>
      </div>

      <div className="card-content">
        <p className="meta">
          {blog.date} • {blog.readTime}
        </p>

        <h3>{blog.title}</h3>

        <p className="excerpt">{truncateText(blog.excerpt, 20)}</p>

        <div className="tags">
          {blog.tags.slice(0, 2).map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <span className="read-more">READ →</span>
      </div>
    </div>
  ))}
</section> 


{selectedPost && (
  <BlogPost
    post={selectedPost}
    onClose={closePost}
    onDelete={deleteBlogFromList}
  />
)}

   




   </div>
  )}

export default Blog;
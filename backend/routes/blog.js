const router = require('express').Router()

const jwt = require('jsonwebtoken')
const {authenticateToken} = require('./userAuth')
const Blog = require('../models/blog')


//get all blogs
router.get('/blog', async (req,res) => {
    try {
        const blogs = await Blog.find().sort({ createdAt: -1})
        return res.json({ status: 'Success', data: blogs})
    }
    catch(error) {
        return res.status(500).json({ message: 'Error occured'})
    }
})

//add blog
router.post('/add-blog', async (req,res) => {
    try {
        
        
        const { id } = req.headers

        
        const blog = new Blog ({
            blog_id: req.body.blog_id,
            category: req.body.category,
            readTime: req.body.readTime,
            date : req.body.date,
            title : req.body.title,
            excerpt: req.body.excerpt,
            featured: req.body.featured, 
            tags: Array.isArray(req.body.tags)? req.body.tags : req.body.tags.split(',').map(tag => tag.trim())
        })
        console.log("Blog created");
        
        await blog.save()
        res.status(200).json({message: 'Blog added successfully'})

    }
    catch(error) {
        res.status(500).json({message: 'Internal server error' })
    }
})

router.put('/update-blog', async (req,res) => {
    try {
        const { id } = req.headers
       if (!id) {
        return res.status(400).json({message: "Blog id is required"}); }

        await Blog.findByIdAndUpdate(id, {
           blog_id: req.body.blog_id,
            category: req.body.category,
            readTime: req.body.readTime,
            date : req.body.date,
            title : req.body.title,
            excerpt: req.body.excerpt,
            featured: req.body.featured, 
            tags: Array.isArray(req.body.tags)? req.body.tags : req.body.tags.split(',').map(tag => tag.trim())
        })
        console.log("Blog updated");
        

        res.status(200).json({message: 'Blog updated successfully'})

    }
    catch(error) {
        res.status(500).json({message: 'Error occured' })
    }
})

//get blog by id
router.get('/get-blog-by-id/:id', async (req,res) => {
    try {
        console.log("Params:", req.params);
        const {id} = req.params
        console.log("ID:", id);
        const blog = await Blog.findById(id)
        console.log("Blog:", blog);
        return res.json({ status: 'Success', data: blog})
    }
    catch(error) {
        return res.status(500).json({ message: 'Error occured'})
    }
})

//delete book
router.delete('/delete-blog', async (req,res) => {
    try {
        const {id} = req.headers
        await Blog.findByIdAndDelete(id)
        return res.status(200).json({message: 'Blog deleted successfully'})
    }
    catch(error){
        return res.status(500).json({message: 'Error occured'})
    }
})

module.exports = router
const mongoose = require("mongoose");

const blog = new mongoose.Schema({
  blog_id : {
    type: Number,
    required: true,
    unique: true,
  },
  category: {
    type: String,
    required: true,
  },
  readTime: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  date: {
    type: String,
    required: true,
  },

  excerpt: {
    type: String,
    required: true,
  },

  tags: {
    type: [String],
    required: true,
  },

  featured: {
    type:Boolean,
    default:false
  }

},{timestamps:true});

module.exports = mongoose.model('blog', blog, 'Blog');
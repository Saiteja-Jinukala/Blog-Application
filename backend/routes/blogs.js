const express = require('express');
const router = express.Router();
const Blog = require('../models/Blog');

// 1. GET all blogs
router.get('/', async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 }); // Show newest first
    res.json(blogs);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching blogs: ' + err.message });
  }
});

// 2. GET a single blog by ID
router.get('/:id', async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ message: 'Blog post not found' });
    }
    res.json(blog);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching blog: ' + err.message });
  }
});

// 3. POST create a new blog
router.post('/', async (req, res) => {
  const { title, content, author } = req.body;

  // Simple validation
  if (!title || !content || !author) {
    return res.status(400).json({ message: 'All fields (title, content, author) are required' });
  }

  try {
    const newBlog = new Blog({ title, content, author });
    const savedBlog = await newBlog.save();
    res.status(201).json(savedBlog);
  } catch (err) {
    res.status(400).json({ message: 'Error saving blog: ' + err.message });
  }
});

// 4. PUT update an existing blog
router.put('/:id', async (req, res) => {
  const { title, content, author } = req.body;

  // Simple validation
  if (!title || !content || !author) {
    return res.status(400).json({ message: 'All fields are required for update' });
  }

  try {
    const updatedBlog = await Blog.findByIdAndUpdate(
      req.params.id,
      { title, content, author },
      { new: true } // Returns the modified document instead of the original
    );

    if (!updatedBlog) {
      return res.status(404).json({ message: 'Blog post not found for updating' });
    }

    res.json(updatedBlog);
  } catch (err) {
    res.status(400).json({ message: 'Error updating blog: ' + err.message });
  }
});

// 5. DELETE a blog
router.delete('/:id', async (req, res) => {
  try {
    const deletedBlog = await Blog.findByIdAndDelete(req.params.id);
    if (!deletedBlog) {
      return res.status(404).json({ message: 'Blog post not found for deleting' });
    }
    res.json({ message: 'Blog post deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting blog: ' + err.message });
  }
});

module.exports = router;

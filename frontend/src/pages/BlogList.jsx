import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function BlogList() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch blogs from API when component loads
  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      // Calls the Express backend GET route
      const response = await axios.get('/api/blogs');
      setBlogs(response.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch blogs. Make sure the backend server is running.');
      setLoading(false);
    }
  };

  // Delete a blog post by ID
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this blog post?')) {
      try {
        // Calls the Express backend DELETE route
        await axios.delete(`/api/blogs/${id}`);
        // Remove the deleted blog from local state
        setBlogs(blogs.filter(blog => blog._id !== id));
      } catch (err) {
        console.error(err);
        alert('Failed to delete the blog post.');
      }
    }
  };

  if (loading) {
    return <div className="loading">Loading blog posts...</div>;
  }

  if (error) {
    return (
      <div className="container">
        <div className="error-message">{error}</div>
      </div>
    );
  }

  return (
    <div className="container">
      <h2 className="page-title">All Blog Posts</h2>

      {blogs.length === 0 ? (
        <div className="no-blogs">
          <h3>No blogs found.</h3>
          <p>Be the first to create a blog post!</p>
          <br />
          <Link to="/create" className="btn btn-primary">Create Blog Post</Link>
        </div>
      ) : (
        blogs.map((blog) => (
          <div key={blog._id} className="blog-card">
            <h2>{blog.title}</h2>
            <div className="blog-meta">
              Written by <strong>{blog.author}</strong> on {new Date(blog.createdAt).toLocaleDateString()}
            </div>
            <p className="blog-content">{blog.content}</p>
            <div className="blog-actions">
              <Link to={`/edit/${blog._id}`} className="btn btn-secondary">Edit</Link>
              <button onClick={() => handleDelete(blog._id)} className="btn btn-danger">Delete</button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default BlogList;

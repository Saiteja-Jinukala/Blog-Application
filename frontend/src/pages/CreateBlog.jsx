import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function CreateBlog() {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Simple validation check before submitting
    if (!title || !author || !content) {
      setError('All fields are required.');
      return;
    }

    try {
      // Calls the Express backend POST route
      await axios.post('/api/blogs', { title, author, content });
      // Redirect to home page after successful creation
      navigate('/');
    } catch (err) {
      console.error(err);
      setError('Failed to create the blog post. Try again.');
    }
  };

  return (
    <div className="container">
      <h2 className="page-title">Create a New Blog Post</h2>

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Blog Title</label>
          <input
            id="title"
            type="text"
            className="form-control"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter blog title"
          />
        </div>

        <div className="form-group">
          <label htmlFor="author">Author Name</label>
          <input
            id="author"
            type="text"
            className="form-control"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Enter author name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="content">Content</label>
          <textarea
            id="content"
            className="form-control"
            rows="6"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your blog content here..."
          ></textarea>
        </div>

        <button type="submit" className="btn btn-primary">Publish Blog</button>
        <button type="button" onClick={() => navigate('/')} className="btn btn-secondary" style={{ marginLeft: '10px' }}>Cancel</button>
      </form>
    </div>
  );
}

export default CreateBlog;

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function EditBlog() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch the current blog details when the edit page loads
  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setLoading(true);
        // Calls the Express backend GET single blog route
        const response = await axios.get(`/api/blogs/${id}`);
        setTitle(response.data.title);
        setAuthor(response.data.author);
        setContent(response.data.content);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError('Could not find the requested blog post.');
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !author || !content) {
      setError('All fields are required.');
      return;
    }

    try {
      // Calls the Express backend PUT route
      await axios.put(`/api/blogs/${id}`, { title, author, content });
      // Redirect back to home list
      navigate('/');
    } catch (err) {
      console.error(err);
      setError('Failed to update the blog post.');
    }
  };

  if (loading) {
    return <div className="loading">Loading blog data...</div>;
  }

  return (
    <div className="container">
      <h2 className="page-title">Edit Blog Post</h2>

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

        <button type="submit" className="btn btn-primary">Save Changes</button>
        <button type="button" onClick={() => navigate('/')} className="btn btn-secondary" style={{ marginLeft: '10px' }}>Cancel</button>
      </form>
    </div>
  );
}

export default EditBlog;

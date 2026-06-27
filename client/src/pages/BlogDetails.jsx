import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const BlogDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [blog, setBlog] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/blogs/${id}`)
      .then(({ data }) => setBlog(data))
      .catch(() => setError('Blog not found'));
  }, [id]);

  const handleDelete = async () => {
    await api.delete(`/blogs/${id}`);
    navigate('/');
  };

  if (error) return <p className="error">{error}</p>;
  if (!blog) return <p className="loading">Loading blog...</p>;

  const isOwner = user?.id === blog.author?._id;

  return (
    <article className="details">
      {blog.coverImage && <img className="details-image" src={blog.coverImage} alt={blog.title} />}

      <p className="meta">
        By <Link to={`/profile/${blog.author?._id}`}>{blog.author?.name}</Link> · {' '}
        {new Date(blog.createdAt).toLocaleDateString()}
      </p>
      <h1>{blog.title}</h1>
      <p className="content">{blog.content}</p>

      {isOwner && (
        <div className="actions">
          <Link className="secondary-btn" to={`/edit/${blog._id}`}>Edit</Link>
          <button className="danger-btn" onClick={handleDelete}>Delete</button>
        </div>
      )}
    </article>
  );
};

export default BlogDetails;

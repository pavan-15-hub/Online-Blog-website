import { useEffect, useState } from 'react';
import BlogCard from '../components/BlogCard';
import api from '../services/api';

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getBlogs = async () => {
      setLoading(true);
      const { data } = await api.get(`/blogs?search=${encodeURIComponent(search)}`);
      setBlogs(data);
      setLoading(false);
    };

    getBlogs();
  }, [search]);

  return (
    <section>
      <div className="hero">
        <h1>Simple stories, cleanly shared.</h1>
        <p>A minimal MERN blog app with authentication and core CRUD features.</p>
      </div>

      <input
        className="search"
        placeholder="Search blogs by title..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      {loading ? (
        <p className="loading">Loading blogs...</p>
      ) : blogs.length === 0 ? (
        <p className="empty">No blogs found.</p>
      ) : (
        <div className="grid">
          {blogs.map((blog) => <BlogCard key={blog._id} blog={blog} />)}
        </div>
      )}
    </section>
  );
};

export default Home;

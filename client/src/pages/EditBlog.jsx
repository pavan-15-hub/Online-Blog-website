import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import BlogForm from '../components/BlogForm';
import api from '../services/api';

const EditBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    api.get(`/blogs/${id}`).then(({ data }) => setBlog(data));
  }, [id]);

  const handleUpdate = async (form) => {
    const { data } = await api.put(`/blogs/${id}`, form);
    navigate(`/blogs/${data._id}`);
  };

  if (!blog) return <p className="loading">Loading blog...</p>;

  return (
    <section className="narrow">
      <h1>Edit Blog</h1>
      <BlogForm initialValues={blog} buttonText="Save Changes" onSubmit={handleUpdate} />
    </section>
  );
};

export default EditBlog;

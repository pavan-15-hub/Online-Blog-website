import { useNavigate } from 'react-router-dom';
import BlogForm from '../components/BlogForm';
import api from '../services/api';

const CreateBlog = () => {
  const navigate = useNavigate();

  const handleCreate = async (form) => {
    const { data } = await api.post('/blogs', form);
    navigate(`/blogs/${data._id}`);
  };

  return (
    <section className="narrow">
      <h1>Create Blog</h1>
      <BlogForm buttonText="Publish Blog" onSubmit={handleCreate} />
    </section>
  );
};

export default CreateBlog;

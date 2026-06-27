import { useState } from 'react';

const BlogForm = ({ initialValues, onSubmit, buttonText }) => {
  const [form, setForm] = useState({
    title: initialValues?.title || '',
    coverImage: initialValues?.coverImage || '',
    content: initialValues?.content || ''
  });
  const [error, setError] = useState('');

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.title.trim() || !form.content.trim()) {
      setError('Title and content are required.');
      return;
    }

    setError('');
    onSubmit(form);
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      {error && <p className="error">{error}</p>}

      <label>
        Title
        <input name="title" value={form.title} onChange={handleChange} />
      </label>

      <label>
        Cover Image URL (optional)
        <input name="coverImage" value={form.coverImage} onChange={handleChange} />
      </label>

      <label>
        Content
        <textarea name="content" rows="10" value={form.content} onChange={handleChange} />
      </label>

      <button className="primary-btn" type="submit">{buttonText}</button>
    </form>
  );
};

export default BlogForm;

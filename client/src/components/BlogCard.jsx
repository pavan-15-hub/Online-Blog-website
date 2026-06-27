import { Link } from 'react-router-dom';

const BlogCard = ({ blog }) => {
  const date = new Date(blog.createdAt).toLocaleDateString();

  return (
    <article className="blog-card">
      {blog.coverImage && (
        <img src={blog.coverImage} alt={blog.title} className="blog-image" />
      )}
      <div className="blog-card-body">
        <p className="meta">By {blog.author?.name || 'Unknown'} · {date}</p>
        <h2>{blog.title}</h2>
        <p>{blog.content.slice(0, 140)}{blog.content.length > 140 ? '...' : ''}</p>
        <Link className="text-link" to={`/blogs/${blog._id}`}>Read more</Link>
      </div>
    </article>
  );
};

export default BlogCard;

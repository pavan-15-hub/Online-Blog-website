import Blog from '../models/Blog.js';

export const getBlogs = async (req, res, next) => {
  try {
    const search = req.query.search || '';
    const query = search ? { title: { $regex: search, $options: 'i' } } : {};

    const blogs = await Blog.find(query)
      .populate('author', 'name email')
      .sort({ createdAt: -1 });

    res.json(blogs);
  } catch (error) {
    next(error);
  }
};

export const getBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id).populate('author', 'name email');

    if (!blog) {
      res.status(404);
      throw new Error('Blog not found');
    }

    res.json(blog);
  } catch (error) {
    next(error);
  }
};

export const createBlog = async (req, res, next) => {
  try {
    const { title, content, coverImage } = req.body;

    if (!title || !content) {
      res.status(400);
      throw new Error('Title and content are required');
    }

    const blog = await Blog.create({
      title,
      content,
      coverImage,
      author: req.user._id
    });

    const populatedBlog = await blog.populate('author', 'name email');
    res.status(201).json(populatedBlog);
  } catch (error) {
    next(error);
  }
};

export const updateBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      res.status(404);
      throw new Error('Blog not found');
    }

    if (blog.author.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error('You can only edit your own blog');
    }

    blog.title = req.body.title || blog.title;
    blog.content = req.body.content || blog.content;
    blog.coverImage = req.body.coverImage ?? blog.coverImage;

    const updatedBlog = await blog.save();
    res.json(await updatedBlog.populate('author', 'name email'));
  } catch (error) {
    next(error);
  }
};

export const deleteBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      res.status(404);
      throw new Error('Blog not found');
    }

    if (blog.author.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error('You can only delete your own blog');
    }

    await blog.deleteOne();
    res.json({ message: 'Blog deleted successfully' });
  } catch (error) {
    next(error);
  }
};

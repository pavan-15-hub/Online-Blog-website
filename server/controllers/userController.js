import Blog from '../models/Blog.js';
import User from '../models/User.js';

export const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password');

    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }

    const blogs = await Blog.find({ author: user._id })
      .populate('author', 'name email')
      .sort({ createdAt: -1 });

    res.json({ user, blogs });
  } catch (error) {
    next(error);
  }
};

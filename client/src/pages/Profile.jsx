import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import BlogCard from '../components/BlogCard';
import api from '../services/api';

const Profile = () => {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    api.get(`/users/${id}`).then(({ data }) => setProfile(data));
  }, [id]);

  if (!profile) return <p className="loading">Loading profile...</p>;

  return (
    <section>
      <div className="profile-header">
        <h1>{profile.user.name}</h1>
        <p>{profile.user.email}</p>
      </div>

      <h2 className="section-title">Published Blogs</h2>
      {profile.blogs.length === 0 ? (
        <p className="empty">No blogs published yet.</p>
      ) : (
        <div className="grid">
          {profile.blogs.map((blog) => <BlogCard key={blog._id} blog={blog} />)}
        </div>
      )}
    </section>
  );
};

export default Profile;

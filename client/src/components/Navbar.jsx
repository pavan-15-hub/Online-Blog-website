import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <Link className="logo" to="/">Minimal Blog</Link>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        {user && <NavLink to="/create">Create</NavLink>}
        {user && <NavLink to={`/profile/${user.id}`}>Profile</NavLink>}
        {!user && <NavLink to="/login">Login</NavLink>}
        {!user && <NavLink to="/register">Register</NavLink>}
        {user && <button onClick={logout}>Logout</button>}
      </div>
    </nav>
  );
};

export default Navbar;

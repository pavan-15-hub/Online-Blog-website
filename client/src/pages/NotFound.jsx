import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="not-found">
      <h1>404</h1>
      <p>The page you are looking for does not exist.</p>
      <Link className="primary-btn" to="/">Go Home</Link>
    </div>
  );
};

export default NotFound;

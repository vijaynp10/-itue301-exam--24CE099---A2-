import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * Navbar — navigation component with React Router <Link> elements.
 * Conditionally shows Login vs Logout and user info based on auth state.
 */
function Navbar() {
  const { member, token, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">💪</span>
          <span className="logo-text">FitZone</span>
        </Link>
      </div>

      <div className="navbar-links">
        {token ? (
          <>
            <Link to="/classes" className="nav-link">Classes</Link>
            <Link to="/my-bookings" className="nav-link">My Bookings</Link>
            {member?.role === 'admin' && (
              <Link to="/admin" className="nav-link nav-link-admin">Admin</Link>
            )}
            <div className="nav-user">
              <span className="nav-user-name">{member?.name}</span>
              <span className="nav-badge">{member?.membershipType}</span>
              <button onClick={handleLogout} className="btn btn-logout">
                Logout
              </button>
            </div>
          </>
        ) : (
          <Link to="/" className="nav-link">Login</Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;

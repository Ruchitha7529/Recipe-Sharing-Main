import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          RecipeShare
        </Link>

        <div className="nav-menu">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/recipes" className="nav-link">Recipes</Link>

          {user ? (
            <>
              <Link to="/my-recipes" className="nav-link">My Recipes</Link>
              <Link to="/favorites" className="nav-link">Favorites</Link>
              {isAdmin && (
                <Link to="/admin" className="nav-link admin-link">Admin Panel</Link>
              )}
              <Link to="/profile" className="nav-link">Profile</Link>
              <button onClick={handleLogout} className="nav-button">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-button-link">Login</Link>
              <Link to="/signup" className="nav-button-link signup">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

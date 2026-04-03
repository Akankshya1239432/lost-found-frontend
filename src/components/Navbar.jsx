import { Link, useNavigate } from "react-router-dom";

function Navbar({ logout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h2>Campus Lost & Found</h2>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/lost">Lost Items</Link></li>
        <li><Link to="/found">Found Items</Link></li>
        <li><Link to="/add">Report Item</Link></li>
        <li><Link to="/dashboard">Dashboard</Link></li>

        <li>
          <button onClick={handleLogout}>Logout</button> {/* ✅ fixed */}
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
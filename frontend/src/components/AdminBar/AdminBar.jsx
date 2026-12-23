import { Link } from "react-router-dom";
import './bar.css'

const AdminBar = () => {
  return (
    <div className="sidebar">
      <h2>Admin</h2>

      <Link to="/admin/dashboard">Dashboard</Link>

      <Link to="/admin/gallery">Gallery</Link>

      <Link to="/admin/blogs">Blogs</Link>

      <Link to="/admin/bio">Bio</Link>
    </div>
  );
};

export default AdminBar;
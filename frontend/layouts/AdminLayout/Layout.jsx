import { Outlet } from "react-router-dom";
import AdminBar from "../../src/components/AdminBar/AdminBar";

const Layout = () => {
  return (
    <div className="admin-layout">
      <h1> ADminlauoty</h1>

      <div className="admin-content">
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;
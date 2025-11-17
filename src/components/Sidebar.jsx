import { Link, useLocation, useNavigate } from "react-router-dom";
import Logo from "../assets/logoTSYP13.png";
import "./Sidebar.css";

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
  };

  const menuItems = [
    { path: "/dashboard", label: "Dashboard"},
    { path: "/patients", label: "Patients"},
    { path: "/alerts", label: "Alertes"},
    { path: "/analytics", label: "Analytics"},
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <img src={Logo} alt="RespAlre Logo" className="sidebar-logo" />
        <h2 className="sidebar-brand">RespAlre</h2>
        <button className="sidebar-close" onClick={() => {}}>✕</button>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`nav-item ${location.pathname === item.path ? "active" : ""}`}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button className="logout-button" onClick={handleLogout}>
          <span className="logout-icon">→</span>
          <span>Log Out</span>
        </button>
      </div>
    </div>
  );
}

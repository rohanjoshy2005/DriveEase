import { useState, useEffect } from "react";
import {
  FaBars,
  FaExpand,
  FaSearch,
} from "react-icons/fa";

import { useAdminAuth } from "../../context/AdminAuthContext";

function Topbar({
  collapsed,
  toggleSidebar,
  toggleMobileSidebar,
}) {
  const { admin } = useAdminAuth();

  const [currentTime, setCurrentTime] = useState(
    new Date()
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const goFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  return (
    <header className="admin-topbar">
      <div className="topbar-left">
        <button
          className="menu-btn desktop-only"
          onClick={toggleSidebar}
        >
          <FaBars />
        </button>

        <button
          className="menu-btn mobile-only"
          onClick={toggleMobileSidebar}
        >
          <FaBars />
        </button>

        <div className="topbar-search">
          <FaSearch />

          <input
            type="text"
            placeholder="Search..."
          />
        </div>
      </div>

      <div className="topbar-right">
        <div className="topbar-time">
          <strong>
            {currentTime.toLocaleDateString()}
          </strong>

          <span>
            {currentTime.toLocaleTimeString()}
          </span>
        </div>

        <button
          className="topbar-icon"
          onClick={goFullscreen}
          title="Fullscreen"
        >
          <FaExpand />
        </button>

        <div className="topbar-profile">
          <div className="profile-avatar">
            {admin?.name
              ?.charAt(0)
              .toUpperCase()}
          </div>

          <div className="profile-info">
            <h4>{admin?.name}</h4>

            <span>
              Administrator
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Topbar;
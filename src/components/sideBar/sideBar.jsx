import React from "react";
import "./sideBar.css";
import logo from "../../assets/logo.png";
import {
  Grid2x2,
  Map,
  MapPin,
  VectorSquare,
  Crosshair,
  TrendingUp,
  User,
} from "lucide-react";

const SideBar = () => {
  return (
    <div className="sidebar">
      {/* sidebar container */}
      <div className="sidebar-content">
        {/* app logo at the top */}
        <img className="sidebar-logo" src={logo} alt="Logo" />

        {/* main navigation icons */}
        <div className="sidebar-menu">
          {/* dashboard */}
          <div className="sidebar-menu-item">
            <Grid2x2 size={27} />
          </div>

          {/* map view */}
          <div className="sidebar-menu-item">
            <Map size={27} />
          </div>

          {/* location marker */}
          <div className="sidebar-menu-item">
            <MapPin size={27} />
          </div>

          {/* area selection / region */}
          <div className="sidebar-menu-item">
            <VectorSquare size={27} />
          </div>

          {/* target / focus */}
          <div className="sidebar-menu-item">
            <Crosshair size={27} />
          </div>

          {/* analytics / stats */}
          <div className="sidebar-menu-item">
            <TrendingUp size={27} />
          </div>
        </div>

        {/* user/profile icon at bottom */}
        <div className="sidebar-menu-item user">
          <User size={27} />
        </div>
      </div>
    </div>
  );
};

export default SideBar;

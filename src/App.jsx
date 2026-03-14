import { useState } from "react";
import CameraView from "./components/CameraView/CameraView";
import SideBar from "./components/sideBar/sideBar";
import TopBar from "./components/topBar/topBar";
import MapView from "./components/MapView/MapView";
import "./App.css";
import EmergencyStop from "./components/EmergencyStop/EmergencyStop";
import Joystick from "./components/JoyStick/JoyStick";
import ZoomControl from "./components/ZoomControl/ZoomControl";

function App() {

  // stores which view is currently shown in the main screen
  const [mainView, setMainView] = useState("camera");

  // controls zoom level of the main view
  const [zoom, setZoom] = useState(1);

  return (
    <div className="dashboard">

      {/* left navigation sidebar */}
      <SideBar />

      <div className="main">

        {/* top information bar */}
        <TopBar />

        {/* zoom buttons / controls */}
        <ZoomControl zoom={zoom} setZoom={setZoom} />

        {/* main display area (camera or map depending on state) */}
        <div className="main-view">
          {mainView === "camera" ? (
            <CameraView zoom={zoom} />
          ) : (
            <MapView zoom={zoom} />
          )}
        </div>

        {/* small preview window to switch views */}
        <div
          className="bottom-left-view"
          onClick={() => setMainView(mainView === "camera" ? "map" : "camera")}
        >
          {mainView === "camera" ? (
            <MapView zoom={1} />
          ) : (
            <CameraView zoom={1} />
          )}
        </div>
      </div>

      {/* emergency stop button */}
      <EmergencyStop />

      {/* robot movement joystick */}
      <Joystick />
    </div>
  );
}

export default App;
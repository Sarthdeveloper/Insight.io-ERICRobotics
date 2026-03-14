import React, { useEffect, useState } from "react";
import "./topBar.css";

const TopBar = () => {

  // robot mode (auto/manual)
  const [mode, setMode] = useState("AUTO");

  // battery percentage
  const [battery, setBattery] = useState(100);

  // signal strength level (1–4)
  const [signal, setSignal] = useState(4);

  // labels for signal strength
  const labels = ["Weak", "Low", "Medium", "Strong"];

  // get battery level from browser API
  useEffect(() => {
    navigator.getBattery().then((batteryObj) => {
      const updateBattery = () => {
        setBattery(Math.round(batteryObj.level * 100));
      };

      updateBattery();
      batteryObj.addEventListener("levelchange", updateBattery);
    });
  }, []);

  // simulate signal strength changes
  useEffect(() => {
    const interval = setInterval(() => {
      const strength = Math.floor(Math.random() * 4) + 1;
      setSignal(strength);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // quick navigation goal
  const quickGoal = () => {
    alert("New navigation goal set");
  };

  // start a new request
  const quickInitiate = () => {
    alert("New request initiating");
  };

  // pause current mission
  const pauseMission = () => {
    alert("Mission paused");
  };

  return (
    <div className="topbar">

      {/* left side: mission status + quick goal */}
      <div className="topbar-left-content">

        {/* mission status */}
        <div className="status">
          <div className="left">
            <span className="status-text">Status</span>
            <span>On Mission 1234</span>
          </div>

          {/* pause button */}
          <button onClick={pauseMission}>II</button>
        </div>

        {/* quick goal shortcut */}
        <div className="goal">
          <span>QUICK GOAL</span>
          <button onClick={quickGoal}>→</button>
        </div>
      </div>

      {/* center system indicators */}
      <div className="topbar-content">

        {/* battery indicator */}
        <div className="status-item">
          <span>{battery}%</span>

          <div className="battery-icon">
            <div
              className="battery-level"
              style={{ width: `${battery}%` }}
            ></div>
          </div>
        </div>

        {/* signal strength */}
        <div className="status-item">
          <div className="signal-bars">
            {[1, 2, 3, 4].map((bar) => (
              <div
                key={bar}
                className={`signal-bar ${signal >= bar ? "active-signal" : ""}`}
              />
            ))}
          </div>

          <span>{labels[signal - 1]}</span>
        </div>

        {/* failsafe status */}
        <div className="status-item">
          <span className="grey">Failsafe</span>
          <span>Okay</span>
          <div className="status-dot green"></div>
        </div>

        {/* system health */}
        <div className="status-item">
          <span className="grey">System</span>
          <span>Okay</span>
          <div className="status-dot green"></div>
        </div>
      </div>

      {/* right side controls */}
      <div className="topbar-right-content">

        {/* mode toggle */}
        <div className="mode">
          <span>MODE</span>

          <div className="switch-mode">
            <span
              className={
                mode === "AUTO" ? "active-mode padding-right" : "padding-left"
              }
              onClick={() => setMode("AUTO")}
            >
              AUTO
            </span>

            <span
              className={
                mode === "MANUAL" ? "active-mode padding-left" : "padding-right"
              }
              onClick={() => setMode("MANUAL")}
            >
              MANUAL
            </span>
          </div>
        </div>

        {/* initiate mission/action */}
        <div className="initiate">
          <span>INITIATE</span>
          <button onClick={quickInitiate}>→</button>
        </div>

      </div>
    </div>
  );
};

export default TopBar;
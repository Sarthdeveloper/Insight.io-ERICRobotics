import "./EmergencyStop.css";
import button from "../../assets/emergency_stop.png";
import { useState } from "react";

function EmergencyStop() {

  // track if button is currently pressed
  const [pressed, setPressed] = useState(false);

  return (
    // emergency stop wrapper
    <div
      className="emergency-stop"
      onClick={() => alert("Emergency Stop Activated")}
    >
      <div className="stop-inner">

        {/* emergency stop button image */}
        <img
          src={button}
          alt=""
          className={`emergency-img ${pressed ? "pressed" : ""}`}
          onMouseDown={() => setPressed(true)}  // press animation start
          onMouseUp={() => setPressed(false)}   // release animation
        />

      </div>
    </div>
  );
}

export default EmergencyStop;
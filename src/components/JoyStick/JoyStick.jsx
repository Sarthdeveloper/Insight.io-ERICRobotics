import "./JoyStick.css";

function Joystick() {

  // function to handle movement direction
  const move = (dir) => {
    console.log("Move:", dir);
  };

  return (
    // joystick wrapper
    <div className="joystick-container">

      {/* joystick layout */}
      <div className="joystick">

        {/* move forward */}
        <button className="up" onClick={() => move("forward")}>
          ▲
        </button>

        {/* move left */}
        <button className="left" onClick={() => move("left")}>
          ◀
        </button>

        {/* center keys showing keyboard controls */}
        <div className="center">
          <span>W</span>

          <div className="middle">
            <span>A</span>
            <span>D</span>
          </div>

          <span>S</span>
        </div>

        {/* move right */}
        <button className="right" onClick={() => move("right")}>
          ▶
        </button>

        {/* move backward */}
        <button className="down" onClick={() => move("back")}>
          ▼
        </button>

      </div>
    </div>
  );
}

export default Joystick;

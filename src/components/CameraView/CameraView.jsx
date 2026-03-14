import video from "/videos/Cameravideo.mp4";
import React from "react";
import "./CameraView.css";

function CameraView({ zoom }) {

  return (
    // container for camera feed
    <div className="camera-container">

      {/* video stream acting as camera feed */}
      <video
        className="camera-video"
        src="/videos/Cameravideo.mp4"
        autoPlay
        loop
        muted
        style={{ transform: `scale(${zoom})` }} // apply zoom scaling
      />

    </div>
  );
}

export default CameraView;
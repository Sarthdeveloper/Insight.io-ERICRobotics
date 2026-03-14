function ZoomControl({ zoom, setZoom }) {

  // increase zoom but cap it at 3
  const zoomIn = () => setZoom((z) => Math.min(z + 0.2, 3));

  // decrease zoom but not below 1
  const zoomOut = () => setZoom((z) => Math.max(z - 0.2, 1));

  return (
    // container for zoom buttons and slider
    <div className="zoom-container">

      {/* zoom in button */}
      <button onClick={zoomIn}>+</button>

      {/* zoom slider */}
      <input
        type="range"
        min="1"
        max="3"
        step="0.1"
        value={zoom}
        onChange={(e) => setZoom(Number(e.target.value))} // update zoom when slider moves
      />

      {/* zoom out button */}
      <button onClick={zoomOut}>−</button>

    </div>
  );
}

export default ZoomControl;
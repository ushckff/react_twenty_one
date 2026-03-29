import React, { useState } from "react";

const MousePosition = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  function handlePointerMove(e) {
    setPosition({ x: e.clientX, y: e.clientY });
  }
  return (
    <div
      onPointerMove={handlePointerMove}
      style={{
        width: "100vw",
        height: "100vh",
      }}
    >
      X: {position.x}, Y: {position.y}
    </div>
  );
};

export default MousePosition;

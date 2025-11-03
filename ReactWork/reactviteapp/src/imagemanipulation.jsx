import React, { useState } from 'react';
import doggy from './component/doggy.jpg';

function ImageManipulation() {
  const [catHeight, setCatHeight] = useState(200);
  const [bgColor, setBgColor] = useState("white");

  return (
    <div style={{ backgroundColor: bgColor, padding: "20px" }}>
      <h2>Image Manipulation</h2>

      <img src={doggy} alt="dog image" height={catHeight} width={200} />

      <div style={{ marginTop: "15px" }}>
        <button onClick={() => setCatHeight(catHeight + 20)}>
          Increase Height
        </button>

        <button onClick={() => setCatHeight(catHeight - 20)} style={{ marginLeft: "10px" }}>
          Decrease Height
        </button>

        <button 
          onClick={() => setBgColor(bgColor === "white" ? "lightblue" : "white")} 
          style={{ marginLeft: "10px" }}
        >
          Change Background
        </button>
      </div>
    </div>
  );
}

export default ImageManipulation;

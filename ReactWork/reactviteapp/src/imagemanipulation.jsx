import React from 'react';
import doggy from './component/doggy.jpg';

function ImageManipulation() {
  return (
    <div>
      <h2>Image Manipulation</h2>
      <div>
        <img src={doggy} alt="dog image" height={200} width={200} />
      </div>
    </div>
  );
}

export default ImageManipulation;
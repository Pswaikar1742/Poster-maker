import React from 'react';
import { Rnd } from 'react-rnd';

const ImageElement = ({ element, isSelected, onSelect, onUpdate, scale }) => {
  const handleDragStop = (e, d) => {
    onUpdate({ x: d.x, y: d.y });
  };

  const handleResizeStop = (e, direction, ref, delta, position) => {
    onUpdate({
      width: parseInt(ref.style.width),
      height: parseInt(ref.style.height),
      x: position.x,
      y: position.y
    });
  };

  return (
    <Rnd
      size={{ width: element.width, height: element.height }}
      position={{ x: element.x, y: element.y }}
      onDragStop={handleDragStop}
      onResizeStop={handleResizeStop}
      minWidth={50}
      minHeight={50}
      bounds="parent"
      lockAspectRatio={false}
      enableResizing={{
        top: true,
        right: true,
        bottom: true,
        left: true,
        topRight: true,
        bottomRight: true,
        bottomLeft: true,
        topLeft: true,
      }}
      style={{
        border: isSelected ? '2px solid #007bff' : '1px solid transparent',
        cursor: 'move'
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      <img
        src={element.src}
        alt="Poster element"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          display: 'block',
          userSelect: 'none',
          pointerEvents: 'none'
        }}
        draggable={false}
      />
      
      {isSelected && (
        <div className="element-handles">
          <div className="resize-handle top-left"></div>
          <div className="resize-handle top-right"></div>
          <div className="resize-handle bottom-left"></div>
          <div className="resize-handle bottom-right"></div>
        </div>
      )}
    </Rnd>
  );
};

export default ImageElement;

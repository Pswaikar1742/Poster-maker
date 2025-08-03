import React from 'react';
import { Rnd } from 'react-rnd';

const TextElement = ({ element, isSelected, onSelect, onUpdate, scale }) => {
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

  const handleDoubleClick = () => {
    const newContent = prompt('Edit text:', element.content);
    if (newContent !== null) {
      onUpdate({ content: newContent });
    }
  };

  return (
    <Rnd
      size={{ width: element.width, height: element.height }}
      position={{ x: element.x, y: element.y }}
      onDragStop={handleDragStop}
      onResizeStop={handleResizeStop}
      minWidth={50}
      minHeight={20}
      bounds="parent"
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
      onDoubleClick={handleDoubleClick}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: `${element.fontSize}px`,
          fontFamily: element.fontFamily,
          color: element.color,
          fontWeight: element.fontWeight,
          textAlign: 'center',
          wordWrap: 'break-word',
          overflow: 'hidden',
          padding: '4px',
          boxSizing: 'border-box',
          userSelect: 'none'
        }}
      >
        {element.content}
      </div>
      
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

export default TextElement;

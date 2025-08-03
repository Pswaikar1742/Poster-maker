import React, { forwardRef } from 'react';
import TextElement from './TextElement';
import ImageElement from './ImageElement';

const Canvas = forwardRef(({ 
  elements, 
  selectedElement, 
  onSelectElement, 
  onUpdateElement, 
  width, 
  height, 
  scale 
}, ref) => {
  
  const handleCanvasClick = (e) => {
    // Only deselect if clicking on the canvas background
    if (e.target.classList.contains('canvas')) {
      onSelectElement(null);
    }
  };

  return (
    <div 
      ref={ref}
      className="canvas" 
      style={{ 
        width: `${width}px`, 
        height: `${height}px`,
        position: 'relative',
        backgroundColor: 'white',
        border: '2px solid #ddd',
        overflow: 'hidden'
      }}
      onClick={handleCanvasClick}
    >
      {/* A2 size indicator */}
      <div className="canvas-info">
        A2 Size: {Math.round(width/scale)} × {Math.round(height/scale)} px
      </div>
      
      {elements.map(element => {
        const isSelected = selectedElement && selectedElement.id === element.id;
        
        if (element.type === 'text') {
          return (
            <TextElement
              key={element.id}
              element={element}
              isSelected={isSelected}
              onSelect={() => onSelectElement(element)}
              onUpdate={(updates) => onUpdateElement(element.id, updates)}
              scale={scale}
            />
          );
        } else if (element.type === 'image') {
          return (
            <ImageElement
              key={element.id}
              element={element}
              isSelected={isSelected}
              onSelect={() => onSelectElement(element)}
              onUpdate={(updates) => onUpdateElement(element.id, updates)}
              scale={scale}
            />
          );
        }
        return null;
      })}
    </div>
  );
});

Canvas.displayName = 'Canvas';

export default Canvas;

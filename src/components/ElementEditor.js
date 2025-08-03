import React from 'react';

const ElementEditor = ({ element, onUpdateElement, onDeleteElement }) => {
  if (!element) return null;

  const handleInputChange = (property, value) => {
    onUpdateElement(element.id, { [property]: value });
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this element?')) {
      onDeleteElement(element.id);
    }
  };

  return (
    <div className="element-editor">
      <div className="editor-header">
        <h3>Edit {element.type === 'text' ? 'Text' : 'Image'}</h3>
        <button className="delete-btn" onClick={handleDelete}>
          Delete
        </button>
      </div>

      <div className="editor-section">
        <h4>Position & Size</h4>
        <div className="input-group">
          <label>X:</label>
          <input
            type="number"
            value={Math.round(element.x)}
            onChange={(e) => handleInputChange('x', parseInt(e.target.value) || 0)}
          />
        </div>
        <div className="input-group">
          <label>Y:</label>
          <input
            type="number"
            value={Math.round(element.y)}
            onChange={(e) => handleInputChange('y', parseInt(e.target.value) || 0)}
          />
        </div>
        <div className="input-group">
          <label>Width:</label>
          <input
            type="number"
            value={Math.round(element.width)}
            onChange={(e) => handleInputChange('width', parseInt(e.target.value) || 50)}
          />
        </div>
        <div className="input-group">
          <label>Height:</label>
          <input
            type="number"
            value={Math.round(element.height)}
            onChange={(e) => handleInputChange('height', parseInt(e.target.value) || 20)}
          />
        </div>
      </div>

      {element.type === 'text' && (
        <>
          <div className="editor-section">
            <h4>Text Content</h4>
            <textarea
              value={element.content}
              onChange={(e) => handleInputChange('content', e.target.value)}
              placeholder="Enter text content..."
              rows={3}
            />
          </div>

          <div className="editor-section">
            <h4>Text Style</h4>
            <div className="input-group">
              <label>Font Size:</label>
              <input
                type="number"
                value={element.fontSize}
                onChange={(e) => handleInputChange('fontSize', parseInt(e.target.value) || 12)}
                min="8"
                max="200"
              />
            </div>
            
            <div className="input-group">
              <label>Font Family:</label>
              <select
                value={element.fontFamily}
                onChange={(e) => handleInputChange('fontFamily', e.target.value)}
              >
                <option value="Inter">Inter</option>
                <option value="Roboto">Roboto</option>
                <option value="Open Sans">Open Sans</option>
                <option value="Arial">Arial</option>
                <option value="Helvetica">Helvetica</option>
                <option value="Times New Roman">Times New Roman</option>
                <option value="Georgia">Georgia</option>
              </select>
            </div>
            
            <div className="input-group">
              <label>Font Weight:</label>
              <select
                value={element.fontWeight}
                onChange={(e) => handleInputChange('fontWeight', e.target.value)}
              >
                <option value="300">Light</option>
                <option value="normal">Normal</option>
                <option value="500">Medium</option>
                <option value="600">Semi Bold</option>
                <option value="700">Bold</option>
              </select>
            </div>
            
            <div className="input-group">
              <label>Color:</label>
              <input
                type="color"
                value={element.color}
                onChange={(e) => handleInputChange('color', e.target.value)}
              />
            </div>
          </div>
        </>
      )}

      {element.type === 'image' && (
        <div className="editor-section">
          <h4>Image Info</h4>
          <p>Original: {element.originalWidth} × {element.originalHeight}px</p>
          <p>Display: {Math.round(element.width)} × {Math.round(element.height)}px</p>
        </div>
      )}
    </div>
  );
};

export default ElementEditor;

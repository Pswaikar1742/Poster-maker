import React, { useRef } from 'react';

const Toolbar = ({ onAddText, onAddImage }) => {
  const fileInputRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      onAddImage(file);
    }
    // Reset the input so the same file can be selected again
    e.target.value = '';
  };

  const triggerImageUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="toolbar">
      <h3>Tools</h3>
      
      <div className="tool-section">
        <h4>Add Elements</h4>
        <button className="tool-btn" onClick={onAddText}>
          <span className="tool-icon">T</span>
          Add Text
        </button>
        
        <button className="tool-btn" onClick={triggerImageUpload}>
          <span className="tool-icon">🖼️</span>
          Add Image
        </button>
        
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          style={{ display: 'none' }}
        />
      </div>

      <div className="tool-section">
        <h4>Instructions</h4>
        <div className="instructions">
          <p>• Click elements to select them</p>
          <p>• Drag to move elements</p>
          <p>• Drag corners to resize</p>
          <p>• Use the editor panel to modify properties</p>
          <p>• Export creates A2 size PNG (4960×7016px)</p>
        </div>
      </div>
    </div>
  );
};

export default Toolbar;

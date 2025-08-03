import React, { useState, useRef } from 'react';
import Canvas from './components/Canvas';
import Toolbar from './components/Toolbar';
import ElementEditor from './components/ElementEditor';
import html2canvas from 'html2canvas';

const App = () => {
  const [elements, setElements] = useState([]);
  const [selectedElement, setSelectedElement] = useState(null);
  const [nextId, setNextId] = useState(1);
  const canvasRef = useRef(null);

  // A2 dimensions at 300 DPI
  const A2_WIDTH = 4960;
  const A2_HEIGHT = 7016;
  
  // Scale factor for display (canvas will be scaled down for screen)
  const DISPLAY_SCALE = 0.1;
  const DISPLAY_WIDTH = A2_WIDTH * DISPLAY_SCALE;
  const DISPLAY_HEIGHT = A2_HEIGHT * DISPLAY_SCALE;

  const addTextElement = () => {
    const newElement = {
      id: nextId,
      type: 'text',
      content: 'New Text',
      x: 50,
      y: 50,
      width: 200,
      height: 50,
      fontSize: 24,
      fontFamily: 'Inter',
      color: '#000000',
      fontWeight: 'normal'
    };
    setElements([...elements, newElement]);
    setNextId(nextId + 1);
    setSelectedElement(newElement);
  };

  const addImageElement = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const aspectRatio = img.width / img.height;
        const newElement = {
          id: nextId,
          type: 'image',
          src: e.target.result,
          x: 50,
          y: 50,
          width: Math.min(300, img.width * DISPLAY_SCALE),
          height: Math.min(300 / aspectRatio, img.height * DISPLAY_SCALE),
          originalWidth: img.width,
          originalHeight: img.height
        };
        setElements([...elements, newElement]);
        setNextId(nextId + 1);
        setSelectedElement(newElement);
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  };

  const updateElement = (id, updates) => {
    setElements(elements.map(el => 
      el.id === id ? { ...el, ...updates } : el
    ));
    if (selectedElement && selectedElement.id === id) {
      setSelectedElement({ ...selectedElement, ...updates });
    }
  };

  const deleteElement = (id) => {
    setElements(elements.filter(el => el.id !== id));
    if (selectedElement && selectedElement.id === id) {
      setSelectedElement(null);
    }
  };

  const exportToPNG = async () => {
    if (!canvasRef.current) return;

    try {
      // Create a temporary canvas at full A2 resolution
      const tempCanvas = document.createElement('div');
      tempCanvas.style.position = 'absolute';
      tempCanvas.style.left = '-9999px';
      tempCanvas.style.top = '-9999px';
      tempCanvas.style.width = `${A2_WIDTH}px`;
      tempCanvas.style.height = `${A2_HEIGHT}px`;
      tempCanvas.style.backgroundColor = 'white';
      tempCanvas.style.transform = 'scale(1)';
      
      document.body.appendChild(tempCanvas);

      // Clone elements at full resolution
      elements.forEach(element => {
        const div = document.createElement('div');
        div.style.position = 'absolute';
        div.style.left = `${element.x / DISPLAY_SCALE}px`;
        div.style.top = `${element.y / DISPLAY_SCALE}px`;
        div.style.width = `${element.width / DISPLAY_SCALE}px`;
        div.style.height = `${element.height / DISPLAY_SCALE}px`;

        if (element.type === 'text') {
          div.textContent = element.content;
          div.style.fontSize = `${element.fontSize / DISPLAY_SCALE}px`;
          div.style.fontFamily = element.fontFamily;
          div.style.color = element.color;
          div.style.fontWeight = element.fontWeight;
          div.style.display = 'flex';
          div.style.alignItems = 'center';
          div.style.justifyContent = 'center';
          div.style.textAlign = 'center';
          div.style.wordWrap = 'break-word';
        } else if (element.type === 'image') {
          const img = document.createElement('img');
          img.src = element.src;
          img.style.width = '100%';
          img.style.height = '100%';
          img.style.objectFit = 'contain';
          div.appendChild(img);
        }

        tempCanvas.appendChild(div);
      });

      // Wait for images to load
      await new Promise(resolve => setTimeout(resolve, 500));

      // Capture the canvas
      const canvas = await html2canvas(tempCanvas, {
        width: A2_WIDTH,
        height: A2_HEIGHT,
        scale: 1,
        useCORS: true,
        allowTaint: true,
        backgroundColor: 'white'
      });

      // Clean up
      document.body.removeChild(tempCanvas);

      // Download the image
      const link = document.createElement('a');
      link.download = 'poster-a2.png';
      link.href = canvas.toDataURL('image/png');
      link.click();

    } catch (error) {
      console.error('Export failed:', error);
      alert('Export failed. Please try again.');
    }
  };

  return (
    <div className="app">
      <div className="app-header">
        <h1>Poster Maker</h1>
        <button className="export-btn" onClick={exportToPNG}>
          Export A2 PNG
        </button>
      </div>
      
      <div className="app-content">
        <Toolbar 
          onAddText={addTextElement}
          onAddImage={addImageElement}
        />
        
        <div className="canvas-container">
          <Canvas
            ref={canvasRef}
            elements={elements}
            selectedElement={selectedElement}
            onSelectElement={setSelectedElement}
            onUpdateElement={updateElement}
            width={DISPLAY_WIDTH}
            height={DISPLAY_HEIGHT}
            scale={DISPLAY_SCALE}
          />
        </div>
        
        {selectedElement && (
          <ElementEditor
            element={selectedElement}
            onUpdateElement={updateElement}
            onDeleteElement={deleteElement}
          />
        )}
      </div>
    </div>
  );
};

export default App;

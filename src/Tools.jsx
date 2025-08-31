import React, { useRef } from 'react';
import { FaPencilAlt, FaEraser, FaRegSquare, FaRegCircle, FaMinus, FaShapes } from 'react-icons/fa';
import { RiSaveLine } from 'react-icons/ri';
import { TbLayoutGrid } from 'react-icons/tb';
import { MdOutlineUndo, MdOutlineRedo } from 'react-icons/md';

const Tools = ({
  tool,
  setTool,
  color,
  setColor,
  size,
  setSize,
  isFilled,
  toggleFill,
  onUndo,
  onRedo,
  onSave,
  canUndo,
  canRedo,
}) => {
  const colors = ['#000000', '#FF0000', '#008000', '#0000FF', '#FFFF00', '#800080', '#FFA500'];
  const hiddenColorInputRef = useRef(null);

  const openColorPicker = () => {
    hiddenColorInputRef.current.click();
  };

  const handleCustomColorChange = (e) => {
    setColor(e.target.value);
  };

  return (
    <div className="tools-panel">
      <div className="tool-section">
        <button
          className={tool === 'pencil' ? 'active' : ''}
          onClick={() => setTool('pencil')}
          title="Pencil"
        >
          <FaPencilAlt />
        </button>
        <button
          className={tool === 'eraser' ? 'active' : ''}
          onClick={() => setTool('eraser')}
          title="Eraser"
        >
          <FaEraser />
        </button>
      </div>
      <div className="tool-section">
        <button
          className={tool === 'line' ? 'active' : ''}
          onClick={() => setTool('line')}
          title="Line"
        >
          <FaMinus />
        </button>
        <button
          className={tool === 'rect' ? 'active' : ''}
          onClick={() => setTool('rect')}
          title="Rectangle"
        >
          <FaRegSquare />
        </button>
        <button
          className={tool === 'oval' ? 'active' : ''}
          onClick={() => setTool('oval')}
          title="Oval"
        >
          <FaRegCircle />
        </button>
        {/* New Polygon Button */}
        <button
          className={tool === 'polygon' ? 'active' : ''}
          onClick={() => setTool('polygon')}
          title="Polygon"
        >
          <FaShapes />
        </button>
      </div>
      <div className="tool-section">
        <button onClick={onUndo} disabled={!canUndo} title="Undo"><MdOutlineUndo /></button>
        <button onClick={onRedo} disabled={!canRedo} title="Redo"><MdOutlineRedo /></button>
      </div>
      <div className="tool-section">
        <button onClick={onSave} title="Save"><RiSaveLine /></button>
        <button onClick={toggleFill} title="Fill"><TbLayoutGrid /> Fill: {isFilled ? 'ON' : 'OFF'}</button>
      </div>
      <div className="tool-section color-picker-section">
        {colors.map((c) => (
          <button
            key={c}
            className="color-swatch"
            style={{ backgroundColor: c }}
            onClick={() => setColor(c)}
            title={c}
          >
          </button>
        ))}
        <button
          className="color-chooser-btn"
          onClick={openColorPicker}
          title="Choose a custom color"
        >
          <div className="current-color-indicator" style={{ backgroundColor: color }}></div>
        </button>
        <input
          type="color"
          ref={hiddenColorInputRef}
          value={color}
          onChange={handleCustomColorChange}
          style={{ display: 'none' }}
        />
      </div>
      <div className="tool-section">
        <label>Size:</label>
        <input type="range" min="1" max="50" value={size} onChange={(e) => setSize(e.target.value)} title="Change Size" />
      </div>
    </div>
  );
};

export default Tools;
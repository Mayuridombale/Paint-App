// src/App.jsx
import React, { useReducer, useState } from 'react';
import Tools from './Tools.jsx';
import Paint from './Paint.jsx';
import './App.css';

// The reducer function for managing the undo/redo history
const historyReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_STROKE':
      const newHistory = state.history.slice(0, state.historyIndex + 1);
      return {
        history: [...newHistory, action.payload],
        historyIndex: newHistory.length,
      };
    case 'UNDO':
      return {
        ...state,
        historyIndex: Math.max(-1, state.historyIndex - 1),
      };
    case 'REDO':
      return {
        ...state,
        historyIndex: Math.min(state.history.length - 1, state.historyIndex + 1),
      };
    default:
      return state;
  }
};

const App = () => {
  const [tool, setTool] = useState('pencil');
  const [color, setColor] = useState('#000000');
  const [size, setSize] = useState(2);
  const [isFilled, setIsFilled] = useState(false);

  const [historyState, dispatchHistory] = useReducer(historyReducer, {
    history: [],
    historyIndex: -1,
  });

  const handleSave = () => {
    const canvas = document.querySelector('canvas');
    if (canvas) {
      const link = document.createElement('a');
      link.href = canvas.toDataURL('image/png');
      link.download = 'MiyuDraw.png';
      link.click();
    }
  };

  return (
    <div className="paint-app-container">
      <Tools
        tool={tool}
        setTool={setTool}
        color={color}
        setColor={setColor}
        size={size}
        setSize={setSize}
        isFilled={isFilled}
        toggleFill={() => setIsFilled(!isFilled)}
        onUndo={() => dispatchHistory({ type: 'UNDO' })}
        onRedo={() => dispatchHistory({ type: 'REDO' })}
        onSave={handleSave}
        canUndo={historyState.historyIndex >= 0}
        canRedo={historyState.historyIndex < historyState.history.length - 1}
      />
      <div className="canvas-wrapper">
        <Paint
          tool={tool}
          color={color}
          size={size}
          isFilled={isFilled}
          history={historyState.history.slice(0, historyState.historyIndex + 1)}
          addStroke={(stroke) => dispatchHistory({ type: 'ADD_STROKE', payload: stroke })}
        />
      </div>
    </div>
  );
};

export default App;
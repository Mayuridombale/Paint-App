import React, { useRef, useEffect, useState } from 'react';

const Paint = ({ tool, color, size, isFilled, history, addStroke }) => {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const startPoint = useRef(null);
  const currentPathPoints = useRef([]);

  // Function to redraw the entire history state
  const redrawCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    context.clearRect(0, 0, canvas.width, canvas.height);

    history.forEach(item => {
      context.strokeStyle = item.outline;
      context.lineWidth = item.size;
      context.fillStyle = item.fill;

      if (item.type === 'path') {
        context.beginPath();
        context.moveTo(item.path[0].x, item.path[0].y);
        item.path.forEach(point => context.lineTo(point.x, point.y));
        context.stroke();
      } else if (item.type === 'rect') {
        context.beginPath();
        context.rect(item.x, item.y, item.width, item.height);
        if (item.fill) context.fill();
        context.stroke();
      } else if (item.type === 'oval') {
        const radiusX = Math.abs(item.width) / 2;
        const radiusY = Math.abs(item.height) / 2;
        const centerX = item.x + item.width / 2;
        const centerY = item.y + item.height / 2;
        context.beginPath();
        context.ellipse(centerX, centerY, radiusX, radiusY, 0, 0, 2 * Math.PI);
        if (item.fill) context.fill();
        context.stroke();
      } else if (item.type === 'line') {
        context.beginPath();
        context.moveTo(item.x1, item.y1);
        context.lineTo(item.x2, item.y2);
        context.stroke();
      } else if (item.type === 'polygon') {
        context.beginPath();
        context.moveTo(item.points[0].x, item.points[0].y);
        item.points.forEach(point => context.lineTo(point.x, point.y));
        context.closePath();
        if (item.fill) context.fill();
        context.stroke();
      }
    });
  };

  useEffect(() => {
    redrawCanvas();
  }, [history]);

  const onMouseDown = (e) => {
    setIsDrawing(true);
    const point = { x: e.nativeEvent.offsetX, y: e.nativeEvent.offsetY };
    startPoint.current = point;
    currentPathPoints.current = [point];
  };

  const onMouseMove = (e) => {
    if (!isDrawing) return;
    const { offsetX, offsetY } = e.nativeEvent;
    const context = canvasRef.current.getContext('2d');
    
    redrawCanvas();

    context.strokeStyle = tool === 'eraser' ? '#FFFFFF' : color;
    context.lineWidth = size;
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.fillStyle = isFilled ? color : 'transparent';
    
    currentPathPoints.current.push({ x: offsetX, y: offsetY });

    if (tool === 'pencil' || tool === 'eraser') {
      context.beginPath();
      context.moveTo(currentPathPoints.current[0].x, currentPathPoints.current[0].y);
      currentPathPoints.current.forEach(point => context.lineTo(point.x, point.y));
      context.stroke();
    } else { // Shape preview
      const width = offsetX - startPoint.current.x;
      const height = offsetY - startPoint.current.y;
      if (tool === 'rect') {
        context.beginPath();
        context.rect(startPoint.current.x, startPoint.current.y, width, height);
        context.stroke();
        if (isFilled) context.fill();
      } else if (tool === 'oval') {
        const radiusX = Math.abs(width) / 2;
        const radiusY = Math.abs(height) / 2;
        const centerX = startPoint.current.x + width / 2;
        const centerY = startPoint.current.y + height / 2;
        context.beginPath();
        context.ellipse(centerX, centerY, radiusX, radiusY, 0, 0, 2 * Math.PI);
        context.stroke();
        if (isFilled) context.fill();
      } else if (tool === 'line') {
        context.beginPath();
        context.moveTo(startPoint.current.x, startPoint.current.y);
        context.lineTo(offsetX, offsetY);
        context.stroke();
      } else if (tool === 'polygon') { // FIX: Correct polygon live preview
        const p1 = startPoint.current;
        const p2 = { x: offsetX, y: offsetY };
        const p3 = { x: startPoint.current.x, y: offsetY };
        
        context.beginPath();
        context.moveTo(p1.x, p1.y);
        context.lineTo(p2.x, p2.y);
        context.lineTo(p3.x, p3.y);
        context.closePath();
        if (isFilled) context.fill();
        context.stroke();
      }
    }
  };

  const onMouseUp = () => {
    if (!isDrawing) return;
    setIsDrawing(false);

    let newStroke = null;
    const endPoint = currentPathPoints.current[currentPathPoints.current.length - 1];
    if (!endPoint) return;

    if (tool === 'pencil' || tool === 'eraser') {
      newStroke = { type: 'path', outline: tool === 'eraser' ? '#FFFFFF' : color, size, path: currentPathPoints.current };
    } else if (tool === 'rect') {
      newStroke = { type: 'rect', outline: color, fill: isFilled ? color : '', size, x: startPoint.current.x, y: startPoint.current.y, width: endPoint.x - startPoint.current.x, height: endPoint.y - startPoint.current.y };
    } else if (tool === 'oval') {
      newStroke = { type: 'oval', outline: color, fill: isFilled ? color : '', size, x: startPoint.current.x, y: startPoint.current.y, width: endPoint.x - startPoint.current.x, height: endPoint.y - startPoint.current.y };
    } else if (tool === 'line') {
      newStroke = { type: 'line', outline: color, size, x1: startPoint.current.x, y1: startPoint.current.y, x2: endPoint.x, y2: endPoint.y };
    } else if (tool === 'polygon') { // FIX: Correct polygon history object
      const p1 = startPoint.current;
      const p2 = { x: endPoint.x, y: endPoint.y };
      const p3 = { x: startPoint.current.x, y: endPoint.y };
      newStroke = { type: 'polygon', outline: color, fill: isFilled ? color : '', size, points: [p1, p2, p3] };
    }

    if (newStroke) {
      addStroke(newStroke);
    }
    startPoint.current = null;
    currentPathPoints.current = [];
  };

  return (
    <canvas
      ref={canvasRef}
      width={1300}
      height={1200}
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
    />
  );
};

export default Paint;
import { useEffect, useRef } from 'react';
import useCanvasSize from '../hooks/useCanvasSize.js';
import { drawRoom } from '../render/room.js';

export default function RoomBackground() {
  const ref = useRef(null);
  const { width, height } = useCanvasSize(ref);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !width || !height) return;
    canvas.width = width;
    canvas.height = height;
    drawRoom(canvas.getContext('2d'), width, height);
  }, [width, height]);

  return <canvas ref={ref} className="room-canvas" aria-hidden="true" />;
}

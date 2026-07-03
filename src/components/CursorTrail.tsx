import React, { useEffect, useRef, useState } from 'react';

const CursorTrail: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const trailRef = useRef<Array<{ x: number; y: number; alpha: number }>>([]);
  const animationFrameRef = useRef<number>();
  const [currentColor, setCurrentColor] = useState('#A3FF00');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      
      // Add new trail point
      trailRef.current.push({
        x: e.clientX,
        y: e.clientY,
        alpha: 1
      });

      // Limit trail length
      if (trailRef.current.length > 25) {
        trailRef.current.shift();
      }
    };

    const handleServiceHover = (e: CustomEvent) => {
      setCurrentColor(e.detail.color);
    };

    const handleServiceLeave = () => {
      setCurrentColor('#A3FF00');
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      trailRef.current.forEach((point) => {
        point.alpha -= 0.04;
        
        if (point.alpha > 0) {
          ctx.save();
          
          // Draw outer glow (larger circle with very low opacity)
          ctx.beginPath();
          ctx.arc(point.x, point.y, (2 + (point.alpha * 2)) * 3, 0, Math.PI * 2);
          ctx.fillStyle = currentColor;
          ctx.globalAlpha = point.alpha * 0.15;
          ctx.fill();

          // Draw inner core (solid circle)
          ctx.beginPath();
          ctx.arc(point.x, point.y, 2 + (point.alpha * 2), 0, Math.PI * 2);
          ctx.fillStyle = currentColor;
          ctx.globalAlpha = point.alpha;
          ctx.fill();
          
          ctx.restore();
        }
      });

      // Remove faded points
      trailRef.current = trailRef.current.filter(point => point.alpha > 0);

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    resizeCanvas();
    animate();

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('service-hover', handleServiceHover as EventListener);
    window.addEventListener('service-leave', handleServiceLeave);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('service-hover', handleServiceHover as EventListener);
      window.removeEventListener('service-leave', handleServiceLeave);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [currentColor]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50"
      style={{ 
        mixBlendMode: 'screen',
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%'
      }}
    />
  );
};

export default CursorTrail;
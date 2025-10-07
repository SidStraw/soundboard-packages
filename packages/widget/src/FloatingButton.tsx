import { useState, useRef, useEffect } from 'react';
import type { Position } from './types';

interface FloatingButtonProps {
  position: Position;
  isOpen: boolean;
  onClick: () => void;
}

const getInitialPosition = (position: Position) => {
  const positions: Record<Position, Record<string, string>> = {
    'top-left': { top: '20px', left: '20px' },
    'top-center': { top: '20px', left: '50%', transform: 'translateX(-50%)' },
    'top-right': { top: '20px', right: '20px' },
    'middle-left': { top: '50%', left: '20px', transform: 'translateY(-50%)' },
    'middle-center': { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' },
    'middle-right': { top: '50%', right: '20px', transform: 'translateY(-50%)' },
    'bottom-left': { bottom: '20px', left: '20px' },
    'bottom-center': { bottom: '20px', left: '50%', transform: 'translateX(-50%)' },
    'bottom-right': { bottom: '20px', right: '20px' },
  };
  return positions[position];
};

export function FloatingButton({ position, isOpen, onClick }: FloatingButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const initialStyle = getInitialPosition(position);
    if (buttonRef.current) {
      Object.assign(buttonRef.current.style, initialStyle);
    }
  }, [position]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!buttonRef.current) return;
    setIsDragging(true);
    const rect = buttonRef.current.getBoundingClientRect();
    setDragStart({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    e.preventDefault();
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging || !buttonRef.current) return;

    const newX = e.clientX - dragStart.x;
    const newY = e.clientY - dragStart.y;

    const maxX = window.innerWidth - buttonRef.current.offsetWidth;
    const maxY = window.innerHeight - buttonRef.current.offsetHeight;

    const clampedX = Math.max(0, Math.min(newX, maxX));
    const clampedY = Math.max(0, Math.min(newY, maxY));

    buttonRef.current.style.left = `${clampedX}px`;
    buttonRef.current.style.top = `${clampedY}px`;
    buttonRef.current.style.transform = 'none';
    buttonRef.current.style.right = 'auto';
    buttonRef.current.style.bottom = 'auto';
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, dragStart]);

  return (
    <button
      ref={buttonRef}
      className="soundboard-widget-button"
      onMouseDown={handleMouseDown}
      onClick={() => {
        // Only trigger onClick if not dragging
        if (!isDragging) {
          onClick();
        }
      }}
      aria-label={isOpen ? 'Close soundboard' : 'Open soundboard'}
      style={{
        position: 'fixed',
        cursor: isDragging ? 'grabbing' : 'grab',
      }}
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        {isOpen ? (
          // Close icon
          <>
            <path d="M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </>
        ) : (
          // Music icon
          <>
            <path
              d="M9 18V5l12-2v13"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="6" cy="18" r="3" stroke="currentColor" strokeWidth="2" />
            <circle cx="18" cy="16" r="3" stroke="currentColor" strokeWidth="2" />
          </>
        )}
      </svg>
    </button>
  );
}

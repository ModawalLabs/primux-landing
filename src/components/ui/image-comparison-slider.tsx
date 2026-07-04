"use client";
import { useState, useRef, useCallback, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ImageComparisonProps {
  beforeContent: React.ReactNode;
  afterContent: React.ReactNode;
  beforeLabel?: string;
  afterLabel?: string;
  height?: number;
}

export function ImageComparison({
  beforeContent,
  afterContent,
  beforeLabel,
  afterLabel,
  height = 500,
}: ImageComparisonProps) {
  const [sliderPosition, setSliderPosition] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!isDragging || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const newPosition = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    setSliderPosition(newPosition);
  }, [isDragging]);

  const handleMouseUp = useCallback(() => setIsDragging(false), []);

  useEffect(() => {
    window.addEventListener('mouseup', handleMouseUp);
    return () => window.removeEventListener('mouseup', handleMouseUp);
  }, [handleMouseUp]);

  return (
    <div
      ref={containerRef}
      className="relative w-full select-none rounded-xl overflow-hidden"
      style={{
        border: '1px solid rgba(255,255,255,0.09)',
        cursor: isDragging ? 'ew-resize' : 'default',
        height: `${height}px`,
      }}
      onMouseMove={e => handleMove(e.clientX)}
      onMouseLeave={handleMouseUp}
      onTouchMove={e => handleMove(e.touches[0].clientX)}
      onTouchEnd={handleMouseUp}
    >
      {/* Before content — full-width background layer */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        {beforeContent}
      </div>

      {/* After content — clipped top layer, revealed from the left */}
      <div
        className="absolute top-0 left-0 w-full h-full overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        {afterContent}
      </div>

      {/* Bottom fade */}
      <div
        aria-hidden
        style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          height: '25%',
          background: 'linear-gradient(to bottom, transparent, #000000)',
          pointerEvents: 'none',
          zIndex: 5,
        }}
      />

      {/* Labels */}
      {afterLabel && (
        <div
          className="absolute bottom-5 left-4 text-xs font-bold tracking-[0.12em] uppercase px-3 py-1.5 rounded-md z-10"
          style={{
            background: 'rgba(124,58,237,0.55)', color: '#e9d5ff',
            backdropFilter: 'blur(6px)', border: '1px solid rgba(124,58,237,0.4)',
            opacity: sliderPosition < 15 ? 0 : 1, transition: 'opacity 0.2s',
          }}
        >
          {afterLabel}
        </div>
      )}
      {beforeLabel && (
        <div
          className="absolute bottom-5 right-4 text-xs font-bold tracking-[0.12em] uppercase px-3 py-1.5 rounded-md z-10"
          style={{
            background: 'rgba(0,0,0,0.6)', color: 'rgba(255,255,255,0.55)',
            backdropFilter: 'blur(6px)', border: '1px solid rgba(255,255,255,0.1)',
            opacity: sliderPosition > 85 ? 0 : 1, transition: 'opacity 0.2s',
          }}
        >
          {beforeLabel}
        </div>
      )}

      {/* Divider line */}
      <div
        style={{
          position: 'absolute', top: 0, bottom: 0, width: '1px', zIndex: 10,
          left: `${sliderPosition}%`,
          background: 'rgba(255,255,255,0.4)',
          pointerEvents: 'none',
        }}
      />

      {/* Drag handle */}
      <div
        style={{
          position: 'absolute', top: '50%', zIndex: 20,
          left: `${sliderPosition}%`,
          width: '40px', height: '40px',
          background: 'white',
          borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 0 0 3px rgba(255,255,255,0.15), 0 4px 20px rgba(0,0,0,0.5)',
          transform: `translate(-50%, -50%) scale(${isDragging ? 1.1 : 1})`,
          transition: 'transform 0.15s',
          cursor: 'ew-resize',
        }}
        onMouseDown={() => setIsDragging(true)}
        onTouchStart={() => setIsDragging(true)}
      >
        <ChevronLeft size={10} className="text-gray-600" />
        <ChevronRight size={10} className="text-gray-600" />
      </div>
    </div>
  );
}

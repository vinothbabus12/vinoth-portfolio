import { useState, type MouseEvent, type ReactNode } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  accentColor?: string;
}

/**
 * Glassmorphic container with subtle cursor-tracking violet spotlight sheen.
 */
export function SpotlightCard({
  children,
  className = '',
  contentClassName = '',
  accentColor = 'rgba(139, 92, 246, 0.16)',
}: SpotlightCardProps) {
  const [coords, setCoords] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setCoords({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden rounded-2xl glass-panel glass-panel-hover ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${coords.x}px ${coords.y}px, ${accentColor}, transparent 65%)`,
        }}
      />
      <div className={`relative z-10 flex h-full flex-col ${contentClassName}`}>{children}</div>
    </div>
  );
}

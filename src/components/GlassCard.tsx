import { useRef, useState, type ReactNode, type MouseEvent } from 'react';
import { useIsDesktopPointer, usePrefersReducedMotion } from '../hooks/useMotion';
import { computeTiltAngles } from '../utils/motion';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  as?: 'article' | 'div' | 'li';
  maxTilt?: number;
}

export function GlassCard({
  children,
  className = '',
  as = 'div',
  maxTilt = 4.5,
}: GlassCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const prefersReduced = usePrefersReducedMotion();
  const isDesktopPointer = useIsDesktopPointer();
  const [transform, setTransform] = useState('perspective(900px) rotateX(0deg) rotateY(0deg)');
  const [isHovered, setIsHovered] = useState(false);

  const tiltEnabled = isDesktopPointer && !prefersReduced;

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (!tiltEnabled || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const { rotateX, rotateY } = computeTiltAngles(event.clientX, event.clientY, rect, maxTilt);
    setTransform(
      `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`
    );
  };

  const handleMouseEnter = () => {
    if (!tiltEnabled) return;
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTransform('perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)');
  };

  const baseClasses = `glass-panel rounded-3xl transition-[transform,border-color,box-shadow] ease-[cubic-bezier(0.16,1,0.3,1)] ${
    isHovered ? 'duration-150' : 'duration-400'
  } ${className}`;

  const inlineStyle = tiltEnabled ? { transform } : undefined;

  if (as === 'article') {
    return (
      <article
        ref={cardRef as React.RefObject<HTMLElement>}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={baseClasses}
        style={inlineStyle}
      >
        {children}
      </article>
    );
  }

  if (as === 'li') {
    return (
      <li
        ref={cardRef as React.RefObject<HTMLLIElement>}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={baseClasses}
        style={inlineStyle}
      >
        {children}
      </li>
    );
  }

  return (
    <div
      ref={cardRef as React.RefObject<HTMLDivElement>}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={baseClasses}
      style={inlineStyle}
    >
      {children}
    </div>
  );
}

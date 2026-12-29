import type { ShapeId } from '../data/shapes';

interface ShapeIconProps {
  shape: ShapeId;
  className?: string;
  active?: boolean;
}

export function ShapeIcon({ shape, className = 'w-5 h-5', active = false }: ShapeIconProps) {
  switch (shape) {
    case 'cube':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2.5 20.5 7.2 12 11.9 3.5 7.2 12 2.5Z" />
          <path d="M3 8.8 11.2 13.3v8.4L3 17.2V8.8Z" opacity="0.88" />
          <path d="M21 8.8 12.8 13.3v8.4l8.2-4.5V8.8Z" opacity="0.72" />
        </svg>
      );
    case 'cuboid':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5v-9Z" fill="#15803d" />
          <path d="M12 3v9M4 7.5l8 4.5 8-4.5" stroke="#ffffff" strokeWidth="1.6" fill="none" />
        </svg>
      );
    case 'pyramid':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3 3.5 19h17L12 3Z" fill="#ea580c" stroke="#0f172a" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="12" cy="14" r="1.4" fill="#fde047" />
        </svg>
      );
    case 'prism':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3.5 19 12 5l8.5 14H3.5Z" />
          <path d="M12 5v14" />
        </svg>
      );
    case 'cylinder':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 7v10c0 1.8 3.1 3.2 7 3.2s7-1.4 7-3.2V7" fill="#ea580c" stroke="#9a3412" strokeWidth="1.4" />
          <ellipse cx="12" cy="7" rx="7" ry="3.2" fill="#fdba74" stroke="#9a3412" strokeWidth="1.4" />
          <path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" stroke="#ffedd5" strokeWidth="1.4" fill="none" />
        </svg>
      );
    case 'cone':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="6.2" ry="2.6" fill={active ? '#fef08a' : '#312e81'} />
          <path d="M6.2 7.2 12 21l5.8-13.8Z" fill={active ? '#fde047' : '#4338ca'} />
        </svg>
      );
    case 'sphere':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#0e7490" strokeWidth="1.9" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" fill="#cffafe" />
          <ellipse cx="12" cy="12" rx="4" ry="8.5" />
          <path d="M3.8 12h16.4M5 8h14M5 16h14" />
        </svg>
      );
  }
}

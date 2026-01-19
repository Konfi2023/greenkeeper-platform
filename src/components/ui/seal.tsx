import React, { useId } from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean; // NEU: Option zum Ausblenden des Textes
}

export default function Logo({ className = "w-12 h-12", showText = true }: LogoProps) {
  const gradientId = useId(); 

  return (
    // Wir entfernen 'gap-4', wenn kein Text da ist, damit das Icon zentriert bleibt
    <div className={`flex items-center select-none ${showText ? 'gap-4' : ''} ${className}`}>
      
      {/* Das Icon (Der Kreis) */}
      {/* Wir setzen w-full h-full, damit es sich dem Eltern-Container anpasst */}
      <div className="w-full h-full mix-blend-multiply pointer-events-none shrink-0 aspect-square">
        <svg viewBox="0 0 512 512" className="w-full h-full">
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#2C3325', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#4a593e', stopOpacity: 1 }} />
            </linearGradient>
          </defs>
          <path
            fill="none"
            stroke="#2C3325"
            strokeWidth="15"
            d="M256.14,485c126.4,0,229-102.6,229-229S382.5,27,256.1,27S27,129.6,27,256S129.7,485,256.14,485z"
          />
          <g>
            <path
              fill={`url(#${gradientId})`}
              d="M288.17,152.06l15.63,12.13c-1.69-1.66-3.5-3.18-5.43-4.56,64.87,1.39,75.23-71.5,75.23-71.5-46.34-6.8-103.74,13.72-98.98,50.13.29,2.09,1.76,5.02.68,6.63-1.3-.8-6.51-3.48-7.94-4.22l20.81,11.38c15.28-22.3,28.85-35.39,71.99-54.76-32.67,31.62-48.98,39.91-71.99,54.76Z"
            />
            <path
              fill={`url(#${gradientId})`}
              fillRule="evenodd"
              d="M240.37,313.67c-49.2,0-89.23-40.03-89.23-89.23s40.03-89.23,89.23-89.23,89.23,40.03,89.23,89.23-40.03,89.23-89.23,89.23M240.37,171.76c-29.05,0-52.68,23.63-52.68,52.68s23.63,52.68,52.68,52.68,52.68-23.64,52.68-52.68-23.63-52.68-52.68-52.68"
            />
            <path
              fill={`url(#${gradientId})`}
              d="M301.41,360.81s-75.31,31.22-95.84,39.56c-24.24,9.84-35.52,29.97-35.52,29.97l-.44-.84c-14.45-27.31-3.72-61.33,23.98-75.99,0,0,75.52-26.96,82.91-29.92,40.9-16.41,48.45-39.61,48.45-39.61l.44.84c14.45,27.31,3.72,61.33-23.98,75.99Z"
            />
          </g>
        </svg>
      </div>

      {/* Der Text (nur wenn showText true ist) */}
      {showText && (
        <span className="font-serif text-3xl tracking-wide text-gk-ink select-none">
          greenkeeper
        </span>
      )}
    </div>
  );
}
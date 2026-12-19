import React from 'react';

export const VillageLogo: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect width="48" height="48" rx="11" fill="#0F4C36" />
    <rect
      x="3"
      y="3"
      width="42"
      height="42"
      rx="8"
      stroke="#C19436"
      strokeWidth="1.25"
      strokeOpacity="0.8"
    />
    <path
      d="M24 10C18.8 15.2 15 20.4 15 26.5C15 30.2 17.4 33 20.5 34V38H27.5V34C30.6 33 33 30.2 33 26.5C33 20.4 29.2 15.2 24 10Z"
      stroke="#E0C37F"
      strokeWidth="1.65"
      strokeLinejoin="round"
    />
    <path d="M24 17V33.5" stroke="#E0C37F" strokeWidth="1.35" strokeLinecap="round" />
    <path
      d="M19 24.5L24 20.5L29 24.5"
      stroke="#E0C37F"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="24" cy="9" r="1.4" fill="#E0C37F" />
  </svg>
);

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
    <path d="M12.004 2C6.486 2 2 6.486 2 12.004c0 1.763.46 3.485 1.335 5.002L2 22l5.121-1.342a9.957 9.957 0 004.883 1.278h.004C17.523 21.936 22 17.45 22 11.932 22 6.416 17.521 2 12.004 2zm0 18.144h-.003a8.18 8.18 0 01-4.172-1.142l-.299-.177-3.04.797.812-2.963-.195-.309a8.163 8.163 0 01-1.25-4.346c0-4.513 3.672-8.185 8.187-8.185 2.186 0 4.242.852 5.787 2.398a8.133 8.133 0 012.396 5.789c-.002 4.515-3.674 8.138-8.223 8.138z" />
  </svg>
);

export const FacebookIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M22 12.061C22 6.505 17.523 2 12 2S2 6.505 2 12.061c0 5.022 3.657 9.184 8.438 9.939v-7.03H7.898v-2.909h2.54V9.845c0-2.522 1.492-3.915 3.777-3.915 1.094 0 2.238.197 2.238.197v2.476h-1.26c-1.243 0-1.63.775-1.63 1.57v1.888h2.773l-.443 2.909h-2.33V22C18.343 21.245 22 17.083 22 12.061z" />
  </svg>
);

export const MadrasaArchVisual: React.FC = () => (
  <div className="relative h-full min-h-[220px] w-full bg-[#0F4C36] overflow-hidden flex items-center justify-center p-8">
    <svg
      viewBox="0 0 320 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full max-w-[280px] opacity-95"
      aria-hidden="true"
    >
      <rect x="16" y="16" width="288" height="188" rx="12" stroke="#C19436" strokeWidth="1" strokeOpacity="0.45" />
      <path
        d="M160 36C125 65 98 92 98 134V186H222V134C222 92 195 65 160 36Z"
        stroke="#E0C37F"
        strokeWidth="1.5"
      />
      <path
        d="M160 56C134 78 114 99 114 134V186H206V134C206 99 186 78 160 56Z"
        stroke="#C19436"
        strokeWidth="1"
        strokeOpacity="0.65"
      />
      <path
        d="M138 148C144 143 152 142 160 147C168 142 176 143 182 148V170C176 166 168 166 160 170C152 166 144 166 138 170V148Z"
        stroke="#E0C37F"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <line x1="160" y1="147" x2="160" y2="170" stroke="#E0C37F" strokeWidth="1.2" />
      <circle cx="160" cy="88" r="10" stroke="#E0C37F" strokeWidth="1.3" />
      <path d="M160 72V104M144 88H176" stroke="#C19436" strokeWidth="0.9" strokeOpacity="0.55" />
      <line x1="60" y1="186" x2="260" y2="186" stroke="#E0C37F" strokeWidth="1.2" strokeOpacity="0.6" />
    </svg>
  </div>
);

export const CreatorMonogram: React.FC = () => (
  <div className="relative w-full aspect-square max-w-[260px] mx-auto rounded-2xl bg-[#0F4C36] border border-[#C19436]/50 overflow-hidden flex flex-col items-center justify-center p-6 text-center">
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className="w-28 h-28 mb-3"
      aria-hidden="true"
    >
      <circle cx="60" cy="60" r="54" stroke="#E0C37F" strokeWidth="1.2" strokeOpacity="0.55" />
      <circle cx="60" cy="60" r="46" stroke="#C19436" strokeWidth="0.8" strokeDasharray="3 4" strokeOpacity="0.7" />
      <text
        x="60"
        y="71"
        textAnchor="middle"
        fill="#E0C37F"
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontSize="42"
        fontWeight="600"
        letterSpacing="2"
      >
        SP
      </text>
    </svg>
    <p className="text-xs text-[#E0C37F]/90 tracking-wide">
      Portrait photograph slot
    </p>
    <p className="text-[11px] text-white/65 mt-1">
      Replace with founder photo
    </p>
  </div>
);

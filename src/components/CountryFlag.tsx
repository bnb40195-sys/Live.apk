import type { CountryCode } from '../types/tv';

interface CountryFlagProps {
  code: CountryCode;
  className?: string;
}

export function CountryFlag({ code, className = 'w-14 h-10' }: CountryFlagProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-lg shadow-sm ring-1 ring-black/15 dark:ring-white/15 shrink-0 ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 60 40" className="w-full h-full block" preserveAspectRatio="xMidYMid slice">
        {code === 'DZ' && (
          <>
            <rect width="30" height="40" x="0" fill="#006233" />
            <rect width="30" height="40" x="30" fill="#ffffff" />
            <circle cx="30" cy="20" r="10" fill="#d21034" />
            <circle cx="32.5" cy="20" r="8" fill="#ffffff" />
            <polygon
              points="34,15 35.4,18.7 39.2,18.7 36.1,21 37.3,24.7 34,22.4 30.7,24.7 31.9,21 28.8,18.7 32.6,18.7"
              fill="#d21034"
            />
          </>
        )}
        {code === 'MA' && (
          <>
            <rect width="60" height="40" fill="#c1272d" />
            <path
              d="M30 11 L35.2 27 L21.6 17.2 L38.4 17.2 L24.8 27 Z"
              fill="none"
              stroke="#006233"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </>
        )}
        {code === 'TN' && (
          <>
            <rect width="60" height="40" fill="#e70013" />
            <circle cx="30" cy="20" r="10.5" fill="#ffffff" />
            <circle cx="30" cy="20" r="7.5" fill="#e70013" />
            <circle cx="32" cy="20" r="6" fill="#ffffff" />
            <polygon
              points="32,16.5 33.1,19.1 35.9,19.1 33.6,20.7 34.4,23.3 32,21.7 29.6,23.3 30.4,20.7 28.1,19.1 30.9,19.1"
              fill="#e70013"
            />
          </>
        )}
        {code === 'LY' && (
          <>
            <rect width="60" height="10" y="0" fill="#e70013" />
            <rect width="60" height="20" y="10" fill="#000000" />
            <rect width="60" height="10" y="30" fill="#239e46" />
            <circle cx="29" cy="20" r="5" fill="#ffffff" />
            <circle cx="30.8" cy="20" r="4.1" fill="#000000" />
            <polygon points="35,17.5 35.8,19.5 37.8,19.5 36.2,20.8 36.8,22.8 35,21.5 33.2,22.8 33.8,20.8 32.2,19.5 34.2,19.5" fill="#ffffff" />
          </>
        )}
        {code === 'EG' && (
          <>
            <rect width="60" height="13.4" y="0" fill="#ce1126" />
            <rect width="60" height="13.4" y="13.3" fill="#ffffff" />
            <rect width="60" height="13.4" y="26.6" fill="#000000" />
            <path d="M26 16 H34 L32 23 L30 24.5 L28 23 Z" fill="#c09300" />
          </>
        )}
        {code === 'SA' && (
          <>
            <rect width="60" height="40" fill="#006c35" />
            <rect x="14" y="14" width="32" height="2.4" rx="1.2" fill="#ffffff" />
            <rect x="18" y="19" width="24" height="2" rx="1" fill="#ffffff" />
            <rect x="15" y="25.5" width="30" height="2" rx="1" fill="#ffffff" />
            <rect x="42" y="24.5" width="1.8" height="4" rx="0.8" fill="#ffffff" />
          </>
        )}
        {code === 'AE' && (
          <>
            <rect width="45" height="13.4" x="15" y="0" fill="#00732f" />
            <rect width="45" height="13.4" x="15" y="13.3" fill="#ffffff" />
            <rect width="45" height="13.4" x="15" y="26.6" fill="#000000" />
            <rect width="15" height="40" x="0" y="0" fill="#ff0000" />
          </>
        )}
        {code === 'PS' && (
          <>
            <rect width="60" height="13.4" y="0" fill="#000000" />
            <rect width="60" height="13.4" y="13.3" fill="#ffffff" />
            <rect width="60" height="13.4" y="26.6" fill="#007a3d" />
            <polygon points="0,0 24,20 0,40" fill="#ce1126" />
          </>
        )}
        {code === 'JO' && (
          <>
            <rect width="60" height="13.4" y="0" fill="#000000" />
            <rect width="60" height="13.4" y="13.3" fill="#ffffff" />
            <rect width="60" height="13.4" y="26.6" fill="#007a3d" />
            <polygon points="0,0 26,20 0,40" fill="#ce1126" />
            <circle cx="9.5" cy="20" r="2.6" fill="#ffffff" />
          </>
        )}
        {code === 'LB' && (
          <>
            <rect width="60" height="10" y="0" fill="#ed1c24" />
            <rect width="60" height="20" y="10" fill="#ffffff" />
            <rect width="60" height="10" y="30" fill="#ed1c24" />
            <polygon points="30,12 24,24 28,24 28,27.5 32,27.5 32,24 36,24" fill="#00a651" />
          </>
        )}
        {code === 'SY' && (
          <>
            <rect width="60" height="13.4" y="0" fill="#007a3d" />
            <rect width="60" height="13.4" y="13.3" fill="#ffffff" />
            <rect width="60" height="13.4" y="26.6" fill="#000000" />
            <circle cx="19" cy="20" r="2.4" fill="#ce1126" />
            <circle cx="30" cy="20" r="2.4" fill="#ce1126" />
            <circle cx="41" cy="20" r="2.4" fill="#ce1126" />
          </>
        )}
        {code === 'IQ' && (
          <>
            <rect width="60" height="13.4" y="0" fill="#ce1126" />
            <rect width="60" height="13.4" y="13.3" fill="#ffffff" />
            <rect width="60" height="13.4" y="26.6" fill="#000000" />
            <text x="30" y="23.5" textAnchor="middle" fill="#007a3d" fontSize="9" fontWeight="700" fontFamily="Cairo, sans-serif">
              الله أكبر
            </text>
          </>
        )}
        {code === 'KW' && (
          <>
            <rect width="60" height="13.4" y="0" fill="#007a3d" />
            <rect width="60" height="13.4" y="13.3" fill="#ffffff" />
            <rect width="60" height="13.4" y="26.6" fill="#ce1126" />
            <polygon points="0,0 16,13.3 16,26.7 0,40" fill="#000000" />
          </>
        )}
        {code === 'BH' && (
          <>
            <rect width="60" height="40" fill="#ce1126" />
            <polygon
              points="0,0 18,0 24,4 18,8 24,12 18,16 24,20 18,24 24,28 18,32 24,36 18,40 0,40"
              fill="#ffffff"
            />
          </>
        )}
        {code === 'QA' && (
          <>
            <rect width="60" height="40" fill="#8a1538" />
            <polygon
              points="0,0 17,0 22,2.2 17,4.4 22,6.6 17,8.8 22,11 17,13.2 22,15.4 17,17.6 22,19.8 17,22 22,24.2 17,26.4 22,28.6 17,30.8 22,33 17,35.2 22,37.4 17,40 0,40"
              fill="#ffffff"
            />
          </>
        )}
        {code === 'YE' && (
          <>
            <rect width="60" height="13.4" y="0" fill="#ce1126" />
            <rect width="60" height="13.4" y="13.3" fill="#ffffff" />
            <rect width="60" height="13.4" y="26.6" fill="#000000" />
          </>
        )}
        {code === 'OM' && (
          <>
            <rect width="60" height="13.4" y="0" fill="#ffffff" />
            <rect width="60" height="13.4" y="13.3" fill="#db161b" />
            <rect width="60" height="13.4" y="26.6" fill="#008000" />
            <rect width="18" height="40" x="0" y="0" fill="#db161b" />
            <circle cx="9" cy="9" r="3" fill="none" stroke="#ffffff" strokeWidth="1.5" />
          </>
        )}
        {code === 'SD' && (
          <>
            <rect width="60" height="13.4" y="0" fill="#d21034" />
            <rect width="60" height="13.4" y="13.3" fill="#ffffff" />
            <rect width="60" height="13.4" y="26.6" fill="#000000" />
            <polygon points="0,0 24,20 0,40" fill="#007229" />
          </>
        )}
        {code === 'MR' && (
          <>
            <rect width="60" height="6" y="0" fill="#d01c1f" />
            <rect width="60" height="28" y="6" fill="#00a95c" />
            <rect width="60" height="6" y="34" fill="#d01c1f" />
            <path d="M19 19 A11 11 0 0 0 41 19 A11 8.5 0 0 1 19 19 Z" fill="#ffd700" />
            <circle cx="30" cy="14" r="2.2" fill="#ffd700" />
          </>
        )}
        {code === 'DJ' && (
          <>
            <rect width="60" height="20" y="0" fill="#6ab2e7" />
            <rect width="60" height="20" y="20" fill="#12ad2b" />
            <polygon points="0,0 28,20 0,40" fill="#ffffff" />
            <polygon
              points="10,14 11.4,18.2 15.8,18.2 12.2,20.8 13.6,25 10,22.4 6.4,25 7.8,20.8 4.2,18.2 8.6,18.2"
              fill="#d7141a"
            />
          </>
        )}
        {code === 'SO' && (
          <>
            <rect width="60" height="40" fill="#4189dd" />
            <polygon
              points="30,11 32.3,17.8 39.5,17.8 33.7,22 35.9,28.8 30,24.6 24.1,28.8 26.3,22 20.5,17.8 27.7,17.8"
              fill="#ffffff"
            />
          </>
        )}
        {code === 'KM' && (
          <>
            <rect width="60" height="10" y="0" fill="#ffd100" />
            <rect width="60" height="10" y="10" fill="#ffffff" />
            <rect width="60" height="10" y="20" fill="#ef3340" />
            <rect width="60" height="10" y="30" fill="#003da5" />
            <polygon points="0,0 28,20 0,40" fill="#009639" />
            <circle cx="11" cy="20" r="6.5" fill="#ffffff" />
            <circle cx="13" cy="20" r="5.5" fill="#009639" />
            <circle cx="14.5" cy="15.5" r="0.9" fill="#ffffff" />
            <circle cx="14.5" cy="18.5" r="0.9" fill="#ffffff" />
            <circle cx="14.5" cy="21.5" r="0.9" fill="#ffffff" />
            <circle cx="14.5" cy="24.5" r="0.9" fill="#ffffff" />
          </>
        )}
      </svg>
    </div>
  );
}

import React from 'react';

interface IconProps {
  className?: string;
}

export const XpFlagLogo: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="xpRed" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FF7A45" />
        <stop offset="100%" stopColor="#D62D0C" />
      </linearGradient>
      <linearGradient id="xpGreen" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#94E043" />
        <stop offset="100%" stopColor="#429E13" />
      </linearGradient>
      <linearGradient id="xpBlue" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#65BEFF" />
        <stop offset="100%" stopColor="#1464D2" />
      </linearGradient>
      <linearGradient id="xpYellow" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFE94A" />
        <stop offset="100%" stopColor="#E69A00" />
      </linearGradient>
    </defs>
    <path d="M4 6.5C8 4.8 12.2 5.2 15.2 6.8L13.5 14.8C10.5 13.4 6.8 13 2.5 14.4L4 6.5Z" fill="url(#xpRed)" />
    <path d="M17.2 7.5C21 9.1 24.8 9.2 29 7.4L27.4 15.3C23.4 17 19.6 16.9 15.6 15.5L17.2 7.5Z" fill="url(#xpGreen)" />
    <path d="M2.2 16.4C6.4 15 10.2 15.4 13.2 16.8L11.6 24.7C8.6 23.3 5 23 0.8 24.4L2.2 16.4Z" fill="url(#xpBlue)" />
    <path d="M15.1 17.5C19 19 22.8 19.1 27 17.4L25.4 25.3C21.5 27 17.6 26.8 13.6 25.4L15.1 17.5Z" fill="url(#xpYellow)" />
  </svg>
);

export const XpFolderIcon: React.FC<IconProps> = ({ className = 'w-11 h-11' }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="folderBack" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F5C754" />
        <stop offset="100%" stopColor="#D6921E" />
      </linearGradient>
      <linearGradient id="folderFront" x1="0" y1="0" x2="0.8" y2="1">
        <stop offset="0%" stopColor="#FFE885" />
        <stop offset="55%" stopColor="#F8C846" />
        <stop offset="100%" stopColor="#DF9A1D" />
      </linearGradient>
    </defs>
    {/* Back tab & body */}
    <path
      d="M6 11C6 9.3 7.3 8 9 8H18.5L21.5 12H40C41.7 12 43 13.3 43 15V37C43 38.7 41.7 40 40 40H9C7.3 40 6 38.7 6 37V11Z"
      fill="url(#folderBack)"
      stroke="#9C650D"
      strokeWidth="1.4"
    />
    {/* Papers peeking out */}
    <rect x="11" y="13" width="26" height="10" rx="1" fill="#FFFFFF" stroke="#B7C4D8" strokeWidth="1" />
    <line x1="14" y1="16" x2="31" y2="16" stroke="#89A4D3" strokeWidth="1.2" />
    {/* Front flap */}
    <path
      d="M4 18C4 16.5 5.2 15.5 6.8 15.5H41.2C42.8 15.5 44 16.8 43.7 18.4L40.8 37.8C40.6 39.1 39.5 40 38.2 40H9.2C7.8 40 6.7 39.1 6.4 37.8L4 18Z"
      fill="url(#folderFront)"
      stroke="#A86D0B"
      strokeWidth="1.4"
    />
    <path d="M5.5 17.5H42" stroke="#FFF6BD" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

export const XpAboutFolderIcon: React.FC<IconProps> = ({ className = 'w-11 h-11' }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="aboutFolder" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFE680" />
        <stop offset="100%" stopColor="#DF971C" />
      </linearGradient>
      <linearGradient id="picSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#5BB6FF" />
        <stop offset="100%" stopColor="#CFEFFF" />
      </linearGradient>
    </defs>
    <path
      d="M6 11C6 9.3 7.3 8 9 8H18.5L21.5 12H39C40.7 12 42 13.3 42 15V37C42 38.7 40.7 40 39 40H9C7.3 40 6 38.7 6 37V11Z"
      fill="url(#aboutFolder)"
      stroke="#9C650D"
      strokeWidth="1.4"
    />
    {/* Picture frame card inside folder */}
    <rect x="13" y="15" width="24" height="20" rx="2" fill="#FFFFFF" stroke="#5372A8" strokeWidth="1.4" />
    <rect x="15.5" y="17.5" width="19" height="15" fill="url(#picSky)" />
    {/* Hills + user silhouette */}
    <path d="M15.5 30C20 26 26 26.5 34.5 29V32.5H15.5V30Z" fill="#5DBB42" />
    <circle cx="25" cy="22.5" r="3" fill="#23559B" />
    <path d="M20.5 30.5C20.5 27.8 22.5 26 25 26C27.5 26 29.5 27.8 29.5 30.5" fill="#23559B" />
  </svg>
);

export const XpMessengerIcon: React.FC<IconProps> = ({ className = 'w-11 h-11' }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="msnGreen" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#9EF261" />
        <stop offset="100%" stopColor="#26871A" />
      </linearGradient>
      <linearGradient id="msnBlue" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#85CFFF" />
        <stop offset="100%" stopColor="#1B66CA" />
      </linearGradient>
    </defs>
    {/* Back green figure */}
    <circle cx="18" cy="14.5" r="5.5" fill="url(#msnGreen)" stroke="#1B6112" strokeWidth="1.3" />
    <path
      d="M8.5 34C8.5 26.5 12.6 22 18 22C23.4 22 27.5 26.5 27.5 34C27.5 35.5 26 36.5 24 36.5H12C10 36.5 8.5 35.5 8.5 34Z"
      fill="url(#msnGreen)"
      stroke="#1B6112"
      strokeWidth="1.3"
    />
    {/* Front blue figure */}
    <circle cx="29" cy="18.5" r="6" fill="url(#msnBlue)" stroke="#10499B" strokeWidth="1.3" />
    <path
      d="M18.5 38.5C18.5 30.5 23 25.5 29 25.5C35 25.5 39.5 30.5 39.5 38.5C39.5 40.2 38 41.2 35.8 41.2H22.2C20 41.2 18.5 40.2 18.5 38.5Z"
      fill="url(#msnBlue)"
      stroke="#10499B"
      strokeWidth="1.3"
    />
    {/* Gloss highlight */}
    <ellipse cx="27" cy="16.5" rx="2" ry="1.3" fill="#FFFFFF" opacity="0.55" />
  </svg>
);

export const XpNotepadIcon: React.FC<IconProps> = ({ className = 'w-11 h-11' }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="npCover" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#9ED5F7" />
        <stop offset="100%" stopColor="#4286C9" />
      </linearGradient>
    </defs>
    {/* Notepad body */}
    <rect x="9" y="8" width="30" height="34" rx="2" fill="#FFFFFF" stroke="#4D6E96" strokeWidth="1.5" />
    {/* Top spiral binding strip */}
    <rect x="9" y="8" width="30" height="8" rx="1.5" fill="url(#npCover)" stroke="#356699" strokeWidth="1.2" />
    {/* Spiral rings */}
    {[13, 18, 23, 28, 33].map((cx) => (
      <g key={cx}>
        <rect x={cx - 1.2} y="5" width="2.4" height="6" rx="1" fill="#D4DCE8" stroke="#4A5D75" strokeWidth="0.9" />
      </g>
    ))}
    {/* Ruled lines */}
    <line x1="14" y1="21" x2="34" y2="21" stroke="#75A3D6" strokeWidth="1.5" />
    <line x1="14" y1="26" x2="34" y2="26" stroke="#A6C4E6" strokeWidth="1.3" />
    <line x1="14" y1="31" x2="31" y2="31" stroke="#A6C4E6" strokeWidth="1.3" />
    <line x1="14" y1="36" x2="27" y2="36" stroke="#A6C4E6" strokeWidth="1.3" />
  </svg>
);

export const XpEmailIcon: React.FC<IconProps> = ({ className = 'w-11 h-11' }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="envBody" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#D7E4F5" />
      </linearGradient>
    </defs>
    {/* Envelope */}
    <rect x="5" y="13" width="36" height="24" rx="2" fill="url(#envBody)" stroke="#436599" strokeWidth="1.5" />
    <path d="M5.5 14.5L23 27.5L40.5 14.5" fill="none" stroke="#5378AD" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M6 36L17.5 24.5M40 36L28.5 24.5" stroke="#87A4CC" strokeWidth="1.3" />
    {/* Classic XP red/gold @ or globe stamp */}
    <circle cx="35" cy="15" r="7.5" fill="#F8C846" stroke="#A3660A" strokeWidth="1.2" />
    <text x="35" y="18.2" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#8C3D00">
      @
    </text>
  </svg>
);

export const XpBrowserIcon: React.FC<IconProps> = ({ className = 'w-11 h-11' }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <defs>
      <radialGradient id="ieBlue" cx="35%" cy="30%" r="65%">
        <stop offset="0%" stopColor="#8FD4FF" />
        <stop offset="55%" stopColor="#2687E8" />
        <stop offset="100%" stopColor="#0D4399" />
      </radialGradient>
      <linearGradient id="ieOrbit" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFF080" />
        <stop offset="100%" stopColor="#E59200" />
      </linearGradient>
    </defs>
    {/* Lowercase e sphere */}
    <circle cx="24" cy="24" r="15.5" fill="url(#ieBlue)" stroke="#0A357A" strokeWidth="1.2" />
    {/* White e shape */}
    <path
      d="M15 24.5H34.5C34.5 18.5 30 14 24 14C17.8 14 13.5 18.8 13.5 24.5C13.5 30.6 18 35 24.5 35C28.8 35 32.2 32.9 33.7 29.8H28.3C27.3 30.9 25.9 31.4 24.4 31.4C21.1 31.4 18.7 29.1 18.4 26H15V24.5ZM18.6 21.8C19.3 19.3 21.4 17.7 24 17.7C26.7 17.7 28.6 19.3 29.2 21.8H18.6Z"
      fill="#FFFFFF"
    />
    {/* Golden swoosh orbit */}
    <path
      d="M7.5 31C5.5 23.5 13 13 24.5 9.2C33.5 6.2 41 8.5 41.5 14C41.8 16.2 40.5 18 38.5 18.5C39.2 14.5 34.5 12 26 14.8C16.5 17.9 10.5 25.5 12.2 32.2C13 35.4 16 37.2 19.5 37.6C13.5 38.2 9 35.8 7.5 31Z"
      fill="url(#ieOrbit)"
      stroke="#9E5E00"
      strokeWidth="0.9"
    />
  </svg>
);

export const XpComputerIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <rect x="4" y="4" width="24" height="17" rx="1.5" fill="#D6D3C6" stroke="#4D5B70" strokeWidth="1.4" />
    <rect x="6.5" y="6.5" width="19" height="12" fill="#3284DF" />
    <path d="M7 16C11 13 18 13.5 25 15.5V18.5H7V16Z" fill="#5CB845" />
    <rect x="11" y="21" width="10" height="3" fill="#A9B3C2" stroke="#4D5B70" strokeWidth="1" />
    <rect x="7" y="24" width="18" height="4" rx="1" fill="#E3E0D4" stroke="#4D5B70" strokeWidth="1.2" />
  </svg>
);

export const XpControlPanelIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <rect x="4" y="5" width="24" height="22" rx="2" fill="#ECE9D8" stroke="#53688A" strokeWidth="1.4" />
    <rect x="4" y="5" width="24" height="5" rx="1" fill="#2A6FE3" />
    <circle cx="11" cy="17" r="4.2" fill="#A9B8CF" stroke="#475A77" strokeWidth="1.2" />
    <circle cx="11" cy="17" r="1.5" fill="#FFFFFF" />
    <rect x="18" y="13.5" width="7" height="2.2" rx="1" fill="#58972A" />
    <rect x="18" y="17.5" width="7" height="2.2" rx="1" fill="#D98324" />
    <rect x="18" y="21.5" width="7" height="2.2" rx="1" fill="#3B79D9" />
  </svg>
);

export const XpHelpIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <circle cx="16" cy="16" r="12.5" fill="#2B84EB" stroke="#0C4594" strokeWidth="1.4" />
    <circle cx="16" cy="16" r="9.5" fill="none" stroke="#85C5FF" strokeWidth="1.2" />
    <text x="16" y="21.5" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#FFFFFF">
      ?
    </text>
  </svg>
);

export const XpSpeakerIcon: React.FC<IconProps & { muted: boolean }> = ({
  className = 'w-4 h-4',
  muted,
}) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      d="M4 9.5H8.5L14.5 4.5V19.5L8.5 14.5H4V9.5Z"
      fill="#DCEEFF"
      stroke="#0C3B78"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    {muted ? (
      <>
        <circle cx="18.2" cy="16.5" r="4.5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1" />
        <path d="M16.4 14.7L20 18.3M20 14.7L16.4 18.3" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
      </>
    ) : (
      <>
        <path d="M17.2 8.5C18.6 9.8 18.6 14.2 17.2 15.5" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M19.8 6.5C22 9 22 15 19.8 17.5" fill="none" stroke="#B6E1FF" strokeWidth="1.5" strokeLinecap="round" />
      </>
    )}
  </svg>
);

export const XpUserAvatarIcon: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="xpAvatarBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#9ED4FF" />
        <stop offset="100%" stopColor="#3B79D9" />
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="36" height="36" rx="4" fill="url(#xpAvatarBg)" stroke="#FFFFFF" strokeWidth="2" />
    <circle cx="20" cy="15" r="6" fill="#FFFFFF" />
    <path d="M10 34C10 27.5 14.5 23.5 20 23.5C25.5 23.5 30 27.5 30 34" fill="#FFFFFF" />
  </svg>
);

export const XpBackIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="10" fill="#46A835" stroke="#1E6814" strokeWidth="1.3" />
    <path d="M15.5 12H8.5M8.5 12L12 8.5M8.5 12L12 15.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const XpForwardIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="10" fill="#46A835" stroke="#1E6814" strokeWidth="1.3" />
    <path d="M8.5 12H15.5M15.5 12L12 8.5M15.5 12L12 15.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const XpUpFolderIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d="M3 7H10L12 9H21V19H3V7Z" fill="#F8C846" stroke="#9C650D" strokeWidth="1.2" />
    <path d="M12 16V10.5M12 10.5L9 13.5M12 10.5L15 13.5" stroke="#1B7014" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const XpSearchIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <circle cx="10.5" cy="10.5" r="6" fill="#DDF1FF" stroke="#1D59B8" strokeWidth="1.8" />
    <path d="M15 15L20 20" stroke="#9C650D" strokeWidth="2.8" strokeLinecap="round" />
  </svg>
);

const XpShortcutBadge: React.FC = () => (
  <g>
    <rect x="3" y="31" width="14" height="14" rx="2" fill="#FFFFFF" stroke="#4D6E96" strokeWidth="1.2" />
    <path d="M6.5 41L12.5 35M12.5 35H8M12.5 35V39.5" stroke="#1B59B8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

export const XpLinkedInIcon: React.FC<IconProps> = ({ className = 'w-11 h-11' }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="xpLiBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#4FA3EB" />
        <stop offset="50%" stopColor="#1B74C9" />
        <stop offset="100%" stopColor="#0E4E96" />
      </linearGradient>
    </defs>
    <rect x="6" y="6" width="36" height="36" rx="6" fill="url(#xpLiBg)" stroke="#0A3A73" strokeWidth="1.5" />
    <path d="M8 10C8 8.3 9.3 7 11 7H37C38.7 7 40 8.3 40 10V15C30 18 18 18 8 15V10Z" fill="#FFFFFF" opacity="0.24" />
    <circle cx="16.5" cy="16.5" r="2.6" fill="#FFFFFF" />
    <rect x="14" y="21" width="5" height="14" rx="1" fill="#FFFFFF" />
    <path
      d="M22.5 21H27.2V23.2C28.1 21.7 29.8 20.6 32.1 20.6C35.8 20.6 37.5 23 37.5 27.1V35H32.5V27.9C32.5 25.8 31.6 24.6 29.9 24.6C28.2 24.6 27.3 25.8 27.3 27.9V35H22.5V21Z"
      fill="#FFFFFF"
    />
    <XpShortcutBadge />
  </svg>
);

export const XpInstagramIcon: React.FC<IconProps> = ({ className = 'w-11 h-11' }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="xpIgBg" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0%" stopColor="#F5A623" />
        <stop offset="48%" stopColor="#DC3B71" />
        <stop offset="100%" stopColor="#6D44C4" />
      </linearGradient>
    </defs>
    <rect x="6" y="6" width="36" height="36" rx="8" fill="url(#xpIgBg)" stroke="#5C205C" strokeWidth="1.5" />
    <path d="M8 12C8 9.2 10.2 7 13 7H35C37.8 7 40 9.2 40 12V16C30 19 18 19 8 16V12Z" fill="#FFFFFF" opacity="0.22" />
    <rect x="12.5" y="12.5" width="23" height="23" rx="6" fill="none" stroke="#FFFFFF" strokeWidth="2.4" />
    <circle cx="24" cy="24" r="5.5" fill="none" stroke="#FFFFFF" strokeWidth="2.4" />
    <circle cx="31" cy="17" r="1.6" fill="#FFFFFF" />
    <XpShortcutBadge />
  </svg>
);

export const XpPhoneIcon: React.FC<IconProps> = ({ className = 'w-11 h-11' }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="xpPhoneBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#86E354" />
        <stop offset="55%" stopColor="#3DA427" />
        <stop offset="100%" stopColor="#236E15" />
      </linearGradient>
    </defs>
    <rect x="6" y="6" width="36" height="36" rx="7" fill="url(#xpPhoneBg)" stroke="#19520E" strokeWidth="1.5" />
    <path d="M8 11C8 8.8 9.8 7 12 7H36C38.2 7 40 8.8 40 11V16C30 19 18 19 8 16V11Z" fill="#FFFFFF" opacity="0.24" />
    <path
      d="M15.8 14.5C14.7 14.5 13.8 15.4 13.8 16.5C13.8 26.8 21.2 34.2 31.5 34.2C32.6 34.2 33.5 33.3 33.5 32.2V28.3C33.5 27.3 32.8 26.5 31.8 26.3L28.1 25.6C27.2 25.4 26.3 25.8 25.8 26.6L24.7 28.2C22 26.7 20.3 25 18.8 22.3L20.4 21.2C21.2 20.7 21.6 19.8 21.4 18.9L20.7 15.2C20.5 14.2 19.7 14.5 18.7 14.5H15.8Z"
      fill="#FFFFFF"
      stroke="#154D0C"
      strokeWidth="0.9"
    />
    <XpShortcutBadge />
  </svg>
);

export const XpGameIcon: React.FC<IconProps> = ({ className = 'w-11 h-11' }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="xpGameSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#3B8DF2" />
        <stop offset="100%" stopColor="#1448A8" />
      </linearGradient>
    </defs>
    <rect x="6" y="6" width="36" height="36" rx="5" fill="url(#xpGameSky)" stroke="#0A2D6E" strokeWidth="1.6" />
    <rect x="9" y="9" width="30" height="30" rx="3" fill="none" stroke="#90C7FF" strokeWidth="1" opacity="0.6" />
    {/* Pixel Star */}
    <path
      d="M24 12L27.2 19.2L35 20.1L29.2 25.4L30.8 33.1L24 29.2L17.2 33.1L18.8 25.4L13 20.1L20.8 19.2L24 12Z"
      fill="#FFE23B"
      stroke="#B87A00"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    {/* Pixel Basket / Catcher Bar */}
    <rect x="14" y="34" width="20" height="4" rx="1" fill="#63D44A" stroke="#1F6E14" strokeWidth="1" />
  </svg>
);

export const XpWarningIcon: React.FC<IconProps> = ({ className = 'w-9 h-9' }) => (
  <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="xpWarnTri" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFE866" />
        <stop offset="100%" stopColor="#F2A900" />
      </linearGradient>
    </defs>
    <path
      d="M20 4L37 34H3L20 4Z"
      fill="url(#xpWarnTri)"
      stroke="#8F5D00"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <rect x="18.3" y="14" width="3.4" height="11" rx="1.2" fill="#2A1C00" />
    <circle cx="20" cy="29" r="2" fill="#2A1C00" />
  </svg>
);

export const XpCameraIcon: React.FC<IconProps> = ({ className = 'w-11 h-11' }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="xpCamBody" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F7F9FC" />
        <stop offset="35%" stopColor="#D6DFE9" />
        <stop offset="85%" stopColor="#A6B4C4" />
        <stop offset="100%" stopColor="#8594A6" />
      </linearGradient>
      <linearGradient id="xpCamGrip" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#4F5D6E" />
        <stop offset="100%" stopColor="#2F3B4A" />
      </linearGradient>
      <linearGradient id="xpCamRing" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#DCE6F2" />
        <stop offset="50%" stopColor="#7C8FA6" />
        <stop offset="100%" stopColor="#4B5B70" />
      </linearGradient>
      <radialGradient id="xpCamLens" cx="38%" cy="34%" r="65%">
        <stop offset="0%" stopColor="#7AD1FF" />
        <stop offset="45%" stopColor="#2168BA" />
        <stop offset="85%" stopColor="#0D2D66" />
        <stop offset="100%" stopColor="#07193B" />
      </radialGradient>
      <linearGradient id="xpCamFlash" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFFDF2" />
        <stop offset="100%" stopColor="#B8D2EC" />
      </linearGradient>
    </defs>

    {/* Top Shutter Button & Mode Dial */}
    <rect x="9" y="10" width="7" height="3" rx="1" fill="#C4CEDB" stroke="#4D5B6E" strokeWidth="1.2" />
    <rect x="19" y="8.5" width="10" height="4" rx="1.2" fill="#E3EAF2" stroke="#4D5B6E" strokeWidth="1.2" />

    {/* Camera Main Chassis */}
    <rect
      x="5"
      y="12.5"
      width="38"
      height="25"
      rx="3.5"
      fill="url(#xpCamBody)"
      stroke="#3F4C5E"
      strokeWidth="1.5"
    />

    {/* Top metallic highlight */}
    <path d="M8.5 14.2H39.5" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" opacity="0.85" />

    {/* Dark Side Grip Strip */}
    <path
      d="M5.8 16C5.8 14.3 7.1 13.2 8.8 13.2H12.5V36.8H8.8C7.1 36.8 5.8 35.7 5.8 34V16Z"
      fill="url(#xpCamGrip)"
    />

    {/* Flash Window */}
    <rect x="30.5" y="16" width="8.5" height="5" rx="1" fill="url(#xpCamFlash)" stroke="#5C6C82" strokeWidth="1.1" />
    <line x1="33" y1="16.5" x2="33" y2="20.5" stroke="#89A2BF" strokeWidth="0.8" />
    <line x1="36.2" y1="16.5" x2="36.2" y2="20.5" stroke="#89A2BF" strokeWidth="0.8" />

    {/* Optical Viewfinder */}
    <rect x="16" y="16" width="5" height="3.8" rx="0.8" fill="#2A466B" stroke="#536378" strokeWidth="1" />

    {/* Outer Metallic Lens Barrel */}
    <circle cx="26" cy="26" r="10.2" fill="url(#xpCamRing)" stroke="#384659" strokeWidth="1.4" />
    <circle cx="26" cy="26" r="8.2" fill="#263242" stroke="#9AB0C9" strokeWidth="0.8" />

    {/* Inner Blue Glass Lens */}
    <circle cx="26" cy="26" r="6.4" fill="url(#xpCamLens)" />

    {/* Lens Glint & Pixel Reflection */}
    <ellipse cx="23.8" cy="23.6" rx="2.3" ry="1.5" fill="#FFFFFF" opacity="0.72" transform="rotate(-25 23.8 23.6)" />
    <circle cx="28.5" cy="28.3" r="1" fill="#9CE0FF" opacity="0.7" />
  </svg>
);


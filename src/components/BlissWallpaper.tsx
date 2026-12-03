import React from 'react';

export const BlissWallpaper: React.FC = () => {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <defs>
          {/* Classic Bliss azure sky */}
          <linearGradient id="blissSky" x1="0" y1="0" x2="0.1" y2="1">
            <stop offset="0%" stopColor="#125BD1" />
            <stop offset="32%" stopColor="#2B84E8" />
            <stop offset="60%" stopColor="#65B5F7" />
            <stop offset="76%" stopColor="#A5D9FD" />
            <stop offset="100%" stopColor="#C4E6FE" />
          </linearGradient>

          {/* Soft cloud glow filter */}
          <filter id="cloudSoft" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
          <filter id="cloudWispy" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="16" />
          </filter>

          {/* Distant sunlit ridge */}
          <linearGradient id="farHill" x1="0" y1="0" x2="0.6" y2="1">
            <stop offset="0%" stopColor="#438F1D" />
            <stop offset="50%" stopColor="#2F7212" />
            <stop offset="100%" stopColor="#1F560B" />
          </linearGradient>

          {/* Iconic Bliss rolling foreground hill */}
          <linearGradient id="mainHill" x1="0.2" y1="0" x2="0.7" y2="1">
            <stop offset="0%" stopColor="#7ED321" />
            <stop offset="24%" stopColor="#65BC19" />
            <stop offset="58%" stopColor="#459812" />
            <stop offset="100%" stopColor="#2B6E09" />
          </linearGradient>

          {/* Sunlit crest sheen */}
          <radialGradient id="hillSun" cx="34%" cy="67%" r="48%">
            <stop offset="0%" stopColor="#A9E841" stopOpacity="0.68" />
            <stop offset="48%" stopColor="#77C91E" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#459812" stopOpacity="0" />
          </radialGradient>

          {/* Subtle grassy blade contour bands */}
          <linearGradient id="hillShadowBand" x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0%" stopColor="#265E08" stopOpacity="0" />
            <stop offset="48%" stopColor="#1E5205" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#1E5205" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="cloudHighlight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
            <stop offset="68%" stopColor="#F3F8FF" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#BDD6F2" stopOpacity="0.65" />
          </linearGradient>
        </defs>

        {/* Sky Backdrop */}
        <rect width="1920" height="1080" fill="url(#blissSky)" />

        {/* High wispy cirrus haze */}
        <g filter="url(#cloudWispy)" opacity="0.55">
          <ellipse cx="420" cy="210" rx="220" ry="34" fill="#E9F5FF" />
          <ellipse cx="860" cy="140" rx="260" ry="28" fill="#E3F2FF" />
          <ellipse cx="1420" cy="180" rx="310" ry="42" fill="#F0F8FF" />
          <ellipse cx="640" cy="540" rx="340" ry="38" fill="#DDF0FF" />
        </g>

        {/* Left-upper small cumulus */}
        <g filter="url(#cloudSoft)" opacity="0.92">
          <ellipse cx="520" cy="200" rx="85" ry="38" fill="#C7DDF6" />
          <circle cx="485" cy="182" r="38" fill="url(#cloudHighlight)" />
          <circle cx="528" cy="172" r="46" fill="url(#cloudHighlight)" />
          <circle cx="570" cy="188" r="32" fill="url(#cloudHighlight)" />
        </g>

        {/* Mid-left lower horizon cumulus */}
        <g filter="url(#cloudSoft)" opacity="0.88">
          <ellipse cx="300" cy="485" rx="140" ry="38" fill="#C2DCF5" />
          <circle cx="230" cy="472" r="42" fill="url(#cloudHighlight)" />
          <circle cx="290" cy="458" r="52" fill="url(#cloudHighlight)" />
          <circle cx="355" cy="468" r="44" fill="url(#cloudHighlight)" />
          <circle cx="405" cy="482" r="30" fill="url(#cloudHighlight)" />
        </g>

        {/* Center-right iconic large cumulus cluster */}
        <g filter="url(#cloudSoft)" opacity="0.95">
          <ellipse cx="1510" cy="275" rx="250" ry="62" fill="#BBD5F2" />
          <circle cx="1330" cy="260" r="58" fill="url(#cloudHighlight)" />
          <circle cx="1410" cy="222" r="78" fill="url(#cloudHighlight)" />
          <circle cx="1515" cy="200" r="95" fill="url(#cloudHighlight)" />
          <circle cx="1618" cy="228" r="76" fill="url(#cloudHighlight)" />
          <circle cx="1695" cy="260" r="56" fill="url(#cloudHighlight)" />
          <ellipse cx="1515" cy="275" rx="210" ry="36" fill="#FFFFFF" opacity="0.72" />
        </g>

        {/* Right-lower drifting cumulus */}
        <g filter="url(#cloudSoft)" opacity="0.9">
          <ellipse cx="1760" cy="465" rx="220" ry="54" fill="#BDD6F3" />
          <circle cx="1635" cy="455" r="52" fill="url(#cloudHighlight)" />
          <circle cx="1720" cy="422" r="72" fill="url(#cloudHighlight)" />
          <circle cx="1820" cy="432" r="68" fill="url(#cloudHighlight)" />
          <circle cx="1900" cy="458" r="54" fill="url(#cloudHighlight)" />
        </g>

        {/* Center-mid bright puff */}
        <g filter="url(#cloudSoft)" opacity="0.86">
          <ellipse cx="1290" cy="470" rx="145" ry="38" fill="#C4DCF5" />
          <circle cx="1210" cy="458" r="42" fill="url(#cloudHighlight)" />
          <circle cx="1285" cy="438" r="58" fill="url(#cloudHighlight)" />
          <circle cx="1360" cy="456" r="44" fill="url(#cloudHighlight)" />
        </g>

        {/* Horizon atmospheric mist */}
        <rect x="0" y="540" width="1920" height="240" fill="url(#blissSky)" opacity="0.28" />

        {/* Distant dark green ridge */}
        <path
          d="M0 680 C 310 618, 680 628, 1080 688 C 1410 738, 1690 732, 1920 710 L 1920 1080 L 0 1080 Z"
          fill="url(#farHill)"
        />

        {/* Secondary rolling slope behind foreground crest */}
        <path
          d="M650 742 C 1020 692, 1460 715, 1920 795 L 1920 1080 L 650 1080 Z"
          fill="#357F11"
          opacity="0.92"
        />

        {/* Iconic Bliss main sweeping green hill */}
        <path
          d="M0 698 C 280 648, 560 652, 920 715 C 1270 776, 1610 818, 1920 806 L 1920 1080 L 0 1080 Z"
          fill="url(#mainHill)"
        />

        {/* Warm sunlight illuminating the left-center hill crest */}
        <path
          d="M0 698 C 280 648, 560 652, 920 715 C 1270 776, 1610 818, 1920 806 L 1920 1080 L 0 1080 Z"
          fill="url(#hillSun)"
        />

        {/* Subtle contour shadow folds across the meadow */}
        <path
          d="M0 845 C 420 790, 930 855, 1480 915 C 1700 940, 1820 935, 1920 925 L 1920 1080 L 0 1080 Z"
          fill="url(#hillShadowBand)"
        />
        <path
          d="M0 950 C 520 905, 1060 948, 1920 1015 L 1920 1080 L 0 1080 Z"
          fill="#1D5106"
          opacity="0.22"
        />
      </svg>
    </div>
  );
};

import React from 'react';

interface DesktopIconProps {
  id: string;
  label: string;
  icon: React.ReactNode;
  isSelected: boolean;
  isMobile: boolean;
  onSelect: (id: string) => void;
  onActivate: () => void;
}

export const DesktopIcon: React.FC<DesktopIconProps> = ({
  id,
  label,
  icon,
  isSelected,
  isMobile,
  onSelect,
  onActivate,
}) => {
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect(id);
    if (isMobile) {
      onActivate();
    }
  };

  const handleDoubleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isMobile) {
      onActivate();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      e.stopPropagation();
      onActivate();
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
      onKeyDown={handleKeyDown}
      aria-selected={isSelected}
      className={`group font-xp pointer-events-auto flex w-[84px] shrink-0 cursor-pointer flex-col items-center gap-1 rounded-[3px] border p-1.5 text-center transition-colors focus-visible:outline-2 focus-visible:outline-white sm:w-[90px] ${
        isSelected
          ? 'border-[#7FB2F0] bg-[#2B68CC]/45'
          : 'border-transparent hover:border-white/30 hover:bg-white/10'
      }`}
    >
      <span
        className={`flex h-11 w-11 items-center justify-center transition-transform duration-100 ${
          isSelected ? 'brightness-105' : ''
        }`}
      >
        {icon}
      </span>
      <span
        className={`xp-icon-shadow rounded-[2px] px-1 py-0.5 text-[11.5px] leading-tight font-medium text-white ${
          isSelected ? 'bg-[#1D54B5]/85' : ''
        }`}
      >
        {label}
      </span>
    </button>
  );
};

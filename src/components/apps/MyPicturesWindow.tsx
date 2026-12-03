import React, { useEffect, useState } from 'react';
import {
  MY_PICTURES,
  PICTURE_FOLDERS,
  PictureCategory,
} from '../../data/pictures';
import {
  XpBackIcon,
  XpCameraIcon,
  XpFolderIcon,
  XpUpFolderIcon,
} from '../XpIcons';

export const MyPicturesWindow: React.FC = () => {
  const [activeFolder, setActiveFolder] = useState<PictureCategory>('all');
  const [viewMode, setViewMode] = useState<'thumbnails' | 'filmstrip'>('thumbnails');
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);

  const filteredPictures = MY_PICTURES;

  const activeFolderMeta =
    PICTURE_FOLDERS.find((f) => f.id === activeFolder) ?? PICTURE_FOLDERS[0];

  const addressText = activeFolderMeta.pathSegment
    ? `C:\\Zahrina\\My Pictures\\${activeFolderMeta.pathSegment}`
    : 'C:\\Zahrina\\My Pictures';

  const handleSelectFolder = (folder: PictureCategory) => {
    setActiveFolder(folder);
    setSelectedIndex(0);
    setPreviewIndex(null);
  };

  useEffect(() => {
    if (previewIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPreviewIndex(null);
      } else if (e.key === 'ArrowLeft') {
        setPreviewIndex((i) => (i !== null && i > 0 ? i - 1 : i));
      } else if (e.key === 'ArrowRight') {
        setPreviewIndex((i) =>
          i !== null && i < filteredPictures.length - 1 ? i + 1 : i
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewIndex, filteredPictures.length]);

  const activeFilmstripPhoto =
    filteredPictures[selectedIndex] ?? filteredPictures[0];
  const previewPhoto =
    previewIndex !== null ? filteredPictures[previewIndex] : undefined;

  return (
    <div className="flex h-full flex-col bg-[#ECE9D8] text-[#1A1A1A]">
      {/* Windows XP Explorer Toolbar */}
      <div className="flex shrink-0 flex-wrap items-center gap-1 border-b border-[#D4D0C8] bg-[#ECE9D8] px-2 py-1">
        <button
          type="button"
          disabled={previewIndex === null && activeFolder === 'all'}
          onClick={() => {
            if (previewIndex !== null) {
              setPreviewIndex(null);
            } else {
              handleSelectFolder('all');
            }
          }}
          className="flex cursor-pointer items-center gap-1 rounded-[3px] border border-transparent px-2 py-1 text-xs hover:border-[#B5B0A1] hover:bg-[#F5F3EB] disabled:cursor-default disabled:opacity-45"
          title="Back"
        >
          <XpBackIcon className="h-4 w-4" />
          <span className="whitespace-nowrap">Back</span>
        </button>

        <button
          type="button"
          disabled={activeFolder === 'all'}
          onClick={() => handleSelectFolder('all')}
          className="flex cursor-pointer items-center gap-1 rounded-[3px] border border-transparent px-2 py-1 text-xs hover:border-[#B5B0A1] hover:bg-[#F5F3EB] disabled:cursor-default disabled:opacity-45"
          title="Up to My Pictures"
        >
          <XpUpFolderIcon className="h-4 w-4" />
          <span className="whitespace-nowrap">Up</span>
        </button>

        <div className="mx-1 h-5 w-px bg-[#C7C3B6]" />

        <button
          type="button"
          onClick={() => {
            setViewMode('thumbnails');
            setPreviewIndex(null);
          }}
          className={`cursor-pointer rounded-[3px] border px-2.5 py-1 text-xs ${
            viewMode === 'thumbnails'
              ? 'border-[#7F9DB9] bg-[#DFDAD0] font-semibold shadow-inner'
              : 'border-transparent hover:border-[#B5B0A1] hover:bg-[#F5F3EB]'
          }`}
        >
          Thumbnails
        </button>

        <button
          type="button"
          onClick={() => {
            setViewMode('filmstrip');
            setPreviewIndex(null);
          }}
          className={`cursor-pointer rounded-[3px] border px-2.5 py-1 text-xs ${
            viewMode === 'filmstrip'
              ? 'border-[#7F9DB9] bg-[#DFDAD0] font-semibold shadow-inner'
              : 'border-transparent hover:border-[#B5B0A1] hover:bg-[#F5F3EB]'
          }`}
        >
          Filmstrip
        </button>
      </div>

      {/* Address Bar */}
      <div className="flex shrink-0 items-center gap-2 border-b border-[#ACA899] bg-[#ECE9D8] px-2.5 py-1 text-xs">
        <span className="shrink-0 text-[#595750]">Address</span>
        <div className="flex min-w-0 flex-1 items-center gap-1.5 border border-[#7F9DB9] bg-white px-2 py-0.5">
          <XpCameraIcon className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate font-xp text-xs text-[#1A1A1A]">
            {addressText}
          </span>
        </div>
      </div>

      {/* Main Split: Left XP Blue Task Sidebar + Right Gallery Area */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        <aside className="xp-task-pane xp-scroll hidden w-48 shrink-0 flex-col gap-3 overflow-y-auto p-3 text-xs md:flex">
          {/* Folders Card */}
          <div className="overflow-hidden rounded-t-[4px] border border-white/60 bg-[#D6DFF7]">
            <div className="xp-task-card-header px-2.5 py-1.5 font-bold">
              Picture Folders
            </div>
            <div className="flex flex-col gap-0.5 p-1.5">
              {PICTURE_FOLDERS.map((folder) => {
                const count = MY_PICTURES.length;
                const isSelected = activeFolder === folder.id;
                return (
                  <button
                    key={folder.id}
                    type="button"
                    onClick={() => handleSelectFolder(folder.id)}
                    className={`flex cursor-pointer items-center justify-between gap-1.5 rounded-[2px] px-1.5 py-1 text-left ${
                      isSelected
                        ? 'bg-[#316AC5] font-semibold text-white'
                        : 'text-[#143C8A] hover:underline'
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-1.5">
                      <XpFolderIcon className="h-4 w-4 shrink-0" />
                      <span className="truncate">{folder.label}</span>
                    </span>
                    <span
                      className={`shrink-0 text-[10.5px] tabular-nums ${
                        isSelected ? 'text-blue-100' : 'text-[#4B68A1]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Picture Tasks Card */}
          <div className="overflow-hidden rounded-t-[4px] border border-white/60 bg-[#D6DFF7]">
            <div className="xp-task-card-header px-2.5 py-1.5 font-bold">
              Picture Tasks
            </div>
            <div className="flex flex-col gap-1.5 p-2.5 text-[#143C8A]">
              <button
                type="button"
                onClick={() => {
                  setViewMode('thumbnails');
                  setPreviewIndex(null);
                }}
                className={`cursor-pointer text-left hover:underline ${
                  viewMode === 'thumbnails' ? 'font-bold text-[#0A255E]' : ''
                }`}
              >
                View as thumbnails
              </button>
              <button
                type="button"
                onClick={() => {
                  setViewMode('filmstrip');
                  setPreviewIndex(null);
                }}
                className={`cursor-pointer text-left hover:underline ${
                  viewMode === 'filmstrip' ? 'font-bold text-[#0A255E]' : ''
                }`}
              >
                View as filmstrip
              </button>
              {filteredPictures.length > 0 && (
                <button
                  type="button"
                  onClick={() => setPreviewIndex(selectedIndex)}
                  className="cursor-pointer text-left hover:underline"
                >
                  Open larger preview
                </button>
              )}
            </div>
          </div>

          {/* Details Card */}
          <div className="overflow-hidden rounded-t-[4px] border border-white/60 bg-[#D6DFF7]">
            <div className="xp-task-card-header px-2.5 py-1.5 font-bold">
              Details
            </div>
            <div className="space-y-1 p-2.5 text-[11px] leading-relaxed text-[#1B336B]">
              <p className="font-bold text-[#0F2B66]">
                {activeFolderMeta.label}
              </p>
              <p className="tabular-nums">
                {filteredPictures.length} picture(s)
              </p>
            </div>
          </div>
        </aside>

        {/* Main Scrollable Content Area */}
        <div className="xp-scroll @container flex min-h-0 flex-1 flex-col overflow-y-auto bg-white p-4 sm:p-5">
          {/* Mobile/Tablet Category Switcher */}
          <div className="mb-4 flex flex-wrap gap-1.5 border-b border-[#D8E2F3] pb-3 md:hidden">
            {PICTURE_FOLDERS.map((folder) => {
              const isSelected = activeFolder === folder.id;
              return (
                <button
                  key={folder.id}
                  type="button"
                  onClick={() => handleSelectFolder(folder.id)}
                  className={`cursor-pointer rounded-[2px] border px-2.5 py-1 text-xs font-semibold ${
                    isSelected
                      ? 'border-[#1B4DB3] bg-[#316AC5] text-white'
                      : 'border-[#B5B0A1] bg-[#ECE9D8] text-[#1A1A1A]'
                  }`}
                >
                  {folder.label}
                </button>
              );
            })}
          </div>

          {filteredPictures.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center py-12 text-center text-xs text-[#595750]">
              <p className="font-bold text-[#0D2E6B]">No Pictures Available</p>
              <p className="mt-1">
                Photos from the selected folder have not been added yet.
              </p>
            </div>
          ) : viewMode === 'filmstrip' && activeFilmstripPhoto ? (
            /* Windows XP Filmstrip Layout */
            <div className="flex min-h-0 flex-1 flex-col gap-3">
              <div className="relative min-h-[220px] w-full flex-1 overflow-hidden border border-[#C9D8EE] bg-[#F4F7FC]">
                <button
                  type="button"
                  onClick={() => setPreviewIndex(selectedIndex)}
                  className="absolute inset-3 flex cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:outline-[#245EDC]"
                  title="Click to enlarge"
                >
                  <img
                    src={activeFilmstripPhoto.src}
                    alt={activeFilmstripPhoto.title}
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full border border-[#B7CAE8] bg-white object-contain shadow-sm"
                  />
                </button>
              </div>

              <div className="flex shrink-0 items-center justify-between gap-2 text-xs">
                <span className="font-medium text-[#143C8A] tabular-nums">
                  {selectedIndex + 1} of {filteredPictures.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={selectedIndex <= 0}
                    onClick={() => setSelectedIndex((i) => Math.max(0, i - 1))}
                    className="xp-btn cursor-pointer rounded-[2px] px-3 py-1 disabled:cursor-default disabled:opacity-45"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    disabled={selectedIndex >= filteredPictures.length - 1}
                    onClick={() =>
                      setSelectedIndex((i) =>
                        Math.min(filteredPictures.length - 1, i + 1)
                      )
                    }
                    className="xp-btn cursor-pointer rounded-[2px] px-3 py-1 disabled:cursor-default disabled:opacity-45"
                  >
                    Next
                  </button>
                </div>
              </div>

              <div className="xp-scroll flex shrink-0 gap-2.5 overflow-x-auto border-t border-[#D8E2F3] pt-2.5 pb-1">
                {filteredPictures.map((pic, idx) => {
                  const isCurrent = idx === selectedIndex;
                  return (
                    <button
                      key={pic.id}
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      className={`flex h-[74px] w-[96px] shrink-0 cursor-pointer items-center justify-center border p-1 transition-colors ${
                        isCurrent
                          ? 'border-2 border-[#316AC5] bg-[#DCE8FA]'
                          : 'border-[#C9D8EE] bg-[#F8FAFE] hover:border-[#6A94DB] hover:bg-[#EBF3FE]'
                      }`}
                    >
                      <img
                        src={pic.src}
                        alt={pic.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="max-h-full max-w-full object-contain"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            /* Windows XP Thumbnails Grid */
            <div className="w-full">
              <div className="mb-3 flex items-center justify-between border-b border-[#E5E3DC] pb-2">
                <h3 className="text-sm font-bold text-[#0D2E6B]">
                  {activeFolderMeta.label} ({filteredPictures.length})
                </h3>
                <span className="text-[11px] text-[#595750]">
                  Click a photo to preview
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3.5 @[340px]:grid-cols-2 @[560px]:grid-cols-3 @[780px]:grid-cols-4">
                {filteredPictures.map((pic, idx) => (
                  <button
                    key={pic.id}
                    type="button"
                    onClick={() => {
                      setSelectedIndex(idx);
                      setPreviewIndex(idx);
                    }}
                    className="group flex cursor-pointer flex-col overflow-hidden rounded-[2px] border border-[#C9D8EE] bg-[#F8FAFE] p-2 text-center transition-colors hover:border-[#316AC5] hover:bg-[#EBF3FE] hover:shadow-sm focus-visible:outline-2 focus-visible:outline-[#245EDC]"
                  >
                    <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-[#EEF3FC] p-1">
                      <img
                        src={pic.src}
                        alt={pic.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="max-h-full max-w-full object-contain transition-transform duration-150 group-hover:scale-[1.03]"
                      />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Status Bar */}
      <div className="flex h-6 shrink-0 items-center justify-between border-t border-[#ACA899] bg-[#ECE9D8] px-3 text-[11px] text-[#4A4842] tabular-nums">
        <span>{filteredPictures.length} picture(s)</span>
        <span>My Pictures</span>
      </div>

      {/* Larger Photo Preview Modal */}
      {previewPhoto && previewIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={previewPhoto.title}
          onClick={() => setPreviewIndex(null)}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="xp-window-frame-active flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-[8px] rounded-b-[4px] bg-[#ECE9D8]"
          >
            <div className="xp-titlebar-active flex h-[30px] shrink-0 items-center justify-between gap-2 px-2.5">
              <div className="flex min-w-0 items-center gap-2">
                <XpCameraIcon className="h-4 w-4 shrink-0" />
                <span className="xp-title-shadow truncate text-xs font-bold text-white">
                  Windows Picture and Fax Viewer — {previewPhoto.title}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setPreviewIndex(null)}
                aria-label="Close photo preview"
                className="flex h-[21px] w-[21px] cursor-pointer items-center justify-center rounded-[3px] border border-white/85 text-white"
                style={{
                  background:
                    'linear-gradient(180deg, #F3876A 0%, #DE4827 48%, #B7260B 100%)',
                }}
              >
                ×
              </button>
            </div>

            <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto bg-[#1D2432] p-3">
              <img
                src={previewPhoto.src}
                alt={previewPhoto.title}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-auto max-w-full object-contain"
              />
            </div>

            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-[#ACA899] bg-[#ECE9D8] px-3 py-2 text-xs">
              <button
                type="button"
                onClick={() => setPreviewIndex(null)}
                className="xp-btn cursor-pointer rounded-[2px] px-3 py-1 font-medium"
              >
                ← Back to Gallery
              </button>
              <div className="flex items-center gap-2">
                <span className="mr-1 text-[#4A4842] tabular-nums">
                  {previewIndex + 1} of {filteredPictures.length}
                </span>
                <button
                  type="button"
                  disabled={previewIndex <= 0}
                  onClick={() =>
                    setPreviewIndex((i) => (i !== null ? i - 1 : null))
                  }
                  className="xp-btn cursor-pointer rounded-[2px] px-3 py-1 disabled:cursor-default disabled:opacity-45"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={previewIndex >= filteredPictures.length - 1}
                  onClick={() =>
                    setPreviewIndex((i) => (i !== null ? i + 1 : null))
                  }
                  className="xp-btn cursor-pointer rounded-[2px] px-3 py-1 disabled:cursor-default disabled:opacity-45"
                >
                  Next
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewIndex(null)}
                  className="xp-btn cursor-pointer rounded-[2px] px-3 py-1 font-semibold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

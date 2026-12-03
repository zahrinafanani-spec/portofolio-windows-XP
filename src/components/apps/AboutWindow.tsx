import React, { useState } from 'react';
import { EDUCATION } from '../../data/education';
import { PROFILE } from '../../data/profile';
import { AppType } from '../../types/window';
import {
  XpAboutFolderIcon,
  XpFolderIcon,
} from '../XpIcons';

interface AboutWindowProps {
  onOpenApp: (app: AppType) => void;
}

type AboutFolder = 'about' | 'education';

export const AboutWindow: React.FC<AboutWindowProps> = ({ onOpenApp }) => {
  const [activeFolder, setActiveFolder] = useState<AboutFolder>('about');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleSelectFolder = (folder: AboutFolder) => {
    setActiveFolder(folder);
    setLightboxIndex(null);
  };

  const address =
    activeFolder === 'about'
      ? 'C:\\Zahrina\\About Me\\Profile'
      : 'C:\\Zahrina\\About Me\\Education';

  return (
    <div className="flex h-full flex-col bg-[#ECE9D8] text-[#1A1A1A]">
      {/* Address Bar */}
      <div className="flex shrink-0 items-center gap-2 border-b border-[#ACA899] bg-[#ECE9D8] px-2.5 py-1.5 text-xs">
        <span className="shrink-0 text-[#595750]">Address</span>
        <div className="flex min-w-0 flex-1 items-center gap-1.5 border border-[#7F9DB9] bg-white px-2 py-0.5">
          <XpAboutFolderIcon className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate text-xs">{address}</span>
        </div>
      </div>

      {/* Main Split */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        {/* XP Blue Task Sidebar */}
        <aside className="xp-task-pane xp-scroll hidden w-48 shrink-0 flex-col gap-3 overflow-y-auto p-3 text-xs sm:flex">
          <div className="overflow-hidden rounded-t-[4px] border border-white/60 bg-[#D6DFF7]">
            <div className="xp-task-card-header px-2.5 py-1.5 font-bold">
              Folders
            </div>
            <div className="flex flex-col gap-1 p-2">
              <button
                type="button"
                onClick={() => handleSelectFolder('about')}
                className={`flex cursor-pointer items-center gap-1.5 rounded-[2px] px-1.5 py-1 text-left ${
                  activeFolder === 'about'
                    ? 'bg-[#316AC5] font-semibold text-white'
                    : 'text-[#143C8A] hover:underline'
                }`}
              >
                <XpAboutFolderIcon className="h-4 w-4 shrink-0" />
                <span>About Me</span>
              </button>
              <button
                type="button"
                onClick={() => handleSelectFolder('education')}
                className={`flex cursor-pointer items-center gap-1.5 rounded-[2px] px-1.5 py-1 text-left ${
                  activeFolder === 'education'
                    ? 'bg-[#316AC5] font-semibold text-white'
                    : 'text-[#143C8A] hover:underline'
                }`}
              >
                <XpFolderIcon className="h-4 w-4 shrink-0" />
                <span>Education</span>
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-t-[4px] border border-white/60 bg-[#D6DFF7]">
            <div className="xp-task-card-header px-2.5 py-1.5 font-bold">
              Other Places
            </div>
            <div className="flex flex-col gap-1.5 p-2.5 text-[#143C8A]">
              <button
                type="button"
                onClick={() => onOpenApp('portfolio_explorer')}
                className="cursor-pointer text-left hover:underline"
              >
                My Portfolio
              </button>
              <button
                type="button"
                onClick={() => onOpenApp('experience')}
                className="cursor-pointer text-left hover:underline"
              >
                Experience
              </button>
              <button
                type="button"
                onClick={() => onOpenApp('connect_browser')}
                className="cursor-pointer text-left hover:underline"
              >
                Connect With Me
              </button>
            </div>
          </div>
        </aside>

        {/* Content Pane */}
        <div className="xp-scroll min-h-0 flex-1 overflow-y-auto bg-white p-4 sm:p-6">
          {/* Mobile folder switcher */}
          <div className="mb-4 flex gap-2 border-b border-[#D8E2F3] pb-3 sm:hidden">
            <button
              type="button"
              onClick={() => handleSelectFolder('about')}
              className={`cursor-pointer rounded-[2px] border px-3 py-1 text-xs font-semibold ${
                activeFolder === 'about'
                  ? 'border-[#1B4DB3] bg-[#316AC5] text-white'
                  : 'border-[#B5B0A1] bg-[#ECE9D8] text-[#1A1A1A]'
              }`}
            >
              About Me
            </button>
            <button
              type="button"
              onClick={() => handleSelectFolder('education')}
              className={`cursor-pointer rounded-[2px] border px-3 py-1 text-xs font-semibold ${
                activeFolder === 'education'
                  ? 'border-[#1B4DB3] bg-[#316AC5] text-white'
                  : 'border-[#B5B0A1] bg-[#ECE9D8] text-[#1A1A1A]'
              }`}
            >
              Education
            </button>
          </div>

          {activeFolder === 'about' ? (
            <div className="space-y-5">
              {/* Profile Header Card */}
              <div className="flex flex-wrap items-center gap-4 border-b border-[#D8E2F3] pb-4">
                <div className="flex flex-col items-center">
                  <img
                    src="/assets/aistudio/Gemini_Generated_Image_ybnwhhybnwhhybnw_80026f5c.jpg"
                    alt={PROFILE.owner}
                    referrerPolicy="no-referrer"
                    className="h-16 w-16 rounded-[4px] border-2 border-[#7F9DB9] bg-[#D3E5FA] object-cover object-top shadow-sm"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#0D2E6B] sm:text-xl">
                    {PROFILE.owner}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-[#215DC6]">
                    {PROFILE.professionalIdentity}
                  </p>
                  <p className="mt-1 text-xs text-[#595750]">
                    {PROFILE.headline}
                  </p>
                </div>
              </div>

              {/* Verbatim About Me Paragraphs */}
              <div className="space-y-4 text-[14px] leading-relaxed text-[#222222]">
                {PROFILE.aboutParagraphs.map((para, index) => (
                  <p key={index}>{para}</p>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* 1. Education Heading */}
              <header className="border-b border-[#D8E2F3] pb-3">
                <h3 className="text-lg font-bold text-[#0D2E6B]">Education</h3>
              </header>

              {/* 2. Education Information Card */}
              <div className="border border-[#D8E2F3] bg-[#F8FAFE] p-4 sm:p-5">
                <p className="text-base font-bold text-[#0D2E6B]">
                  {EDUCATION.degree}
                </p>
                <p className="mt-1 text-sm font-semibold text-[#215DC6]">
                  {EDUCATION.institution}
                </p>

                <dl className="mt-4 grid grid-cols-1 gap-3 border-t border-[#DCE6F5] pt-3 text-xs sm:grid-cols-2">
                  <div>
                    <dt className="text-[#595750]">Period</dt>
                    <dd className="mt-0.5 font-bold text-[#1A1A1A] tabular-nums">
                      {EDUCATION.period}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#595750]">GPA</dt>
                    <dd className="mt-0.5 font-bold text-[#1A1A1A] tabular-nums">
                      {EDUCATION.gpa}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* 3. My Academic Journey */}
              <section className="space-y-3 border-t border-[#E3EAF6] pt-5">
                <h4 className="text-sm font-bold text-[#143C8A]">
                  My Academic Journey
                </h4>
                <div className="space-y-3.5 text-[14px] leading-relaxed text-[#222222]">
                  {EDUCATION.academicJourneyParagraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </section>

              {/* 4. University Highlights Photo Gallery */}
              <section className="@container space-y-3 border-t border-[#E3EAF6] pt-5">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-bold text-[#143C8A]">
                    University Highlights
                  </h4>
                  {EDUCATION.universityHighlights.length > 0 && (
                    <span className="text-[11px] text-[#595750]">
                      Click photo to enlarge
                    </span>
                  )}
                </div>

                {EDUCATION.universityHighlights.length > 0 ? (
                  <div className="grid grid-cols-1 gap-3 @[340px]:grid-cols-2 @[680px]:grid-cols-3">
                    {EDUCATION.universityHighlights.map((photo, idx) => (
                      <button
                        key={photo.src}
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        className="group flex cursor-pointer items-center justify-center overflow-hidden border border-[#C9D8EE] bg-[#F8FAFE] p-1.5 transition-colors hover:border-[#316AC5] hover:bg-[#EBF3FE] focus-visible:outline-2 focus-visible:outline-[#245EDC]"
                      >
                        <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-[#EEF3FC]">
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="max-h-full max-w-full object-contain transition-transform duration-150 group-hover:scale-[1.02]"
                          />
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="border border-[#D8E2F3] bg-[#F8FAFE] p-4 text-xs text-[#595750]">
                    University highlight photos have not been added yet.
                  </div>
                )}
              </section>
            </div>
          )}
        </div>
      </div>

      {/* Status Bar */}
      <div className="flex h-6 shrink-0 items-center justify-between border-t border-[#ACA899] bg-[#ECE9D8] px-3 text-[11px] text-[#4A4842]">
        <span>{activeFolder === 'about' ? 'About Me' : 'Education'}</span>
        <span>{PROFILE.owner}</span>
      </div>

      {/* University Highlights Lightbox Modal */}
      {activeFolder === 'education' &&
        lightboxIndex !== null &&
        EDUCATION.universityHighlights[lightboxIndex] && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={EDUCATION.universityHighlights[lightboxIndex].alt}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="xp-window-frame-active flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-[8px] rounded-b-[4px] bg-[#ECE9D8]"
            >
              <div className="xp-titlebar-active flex h-[30px] shrink-0 items-center justify-between gap-2 px-2.5">
                <span className="xp-title-shadow truncate text-xs font-bold text-white">
                  University Highlights —{' '}
                  {EDUCATION.universityHighlights[lightboxIndex].alt}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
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
                  src={EDUCATION.universityHighlights[lightboxIndex].src}
                  alt={EDUCATION.universityHighlights[lightboxIndex].alt}
                  referrerPolicy="no-referrer"
                  className="max-h-[70vh] w-auto max-w-full object-contain"
                />
              </div>
              <div className="flex shrink-0 items-center justify-between border-t border-[#ACA899] bg-[#ECE9D8] px-3 py-2 text-xs">
                <span className="text-[#4A4842] tabular-nums">
                  Photo {lightboxIndex + 1} of{' '}
                  {EDUCATION.universityHighlights.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={lightboxIndex <= 0}
                    onClick={() =>
                      setLightboxIndex((i) => (i !== null ? i - 1 : null))
                    }
                    className="xp-btn cursor-pointer rounded-[2px] px-3 py-1 disabled:cursor-default disabled:opacity-45"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    disabled={
                      lightboxIndex >= EDUCATION.universityHighlights.length - 1
                    }
                    onClick={() =>
                      setLightboxIndex((i) => (i !== null ? i + 1 : null))
                    }
                    className="xp-btn cursor-pointer rounded-[2px] px-3 py-1 disabled:cursor-default disabled:opacity-45"
                  >
                    Next
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(null)}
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

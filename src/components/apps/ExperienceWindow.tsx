import React, { useState } from 'react';
import { EXPERIENCES, ExperienceEntry } from '../../data/experiences';
import { PROFILE } from '../../data/profile';
import { XpFolderIcon, XpMessengerIcon } from '../XpIcons';

interface ExperienceWindowProps {
  onOpenPortfolioProject: (projectNumber: number) => void;
  onNotify: (title: string, message: string) => void;
}

export const ExperienceWindow: React.FC<ExperienceWindowProps> = ({
  onOpenPortfolioProject,
  onNotify,
}) => {
  const [selectedId, setSelectedId] = useState<ExperienceEntry['id']>(
    EXPERIENCES[0].id
  );
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const activeExp =
    EXPERIENCES.find((exp) => exp.id === selectedId) ?? EXPERIENCES[0];

  const handleUnavailableImage = (actionLabel: string, expectedPath: string) => {
    onNotify(
      'Supporting Documents',
      `${actionLabel} unavailable: certificate image has not been uploaded yet (${expectedPath}).`
    );
  };

  return (
    <div className="flex h-full flex-col bg-[#ECE9D8] text-[#1A1A1A]">
      {/* Windows Messenger-inspired Top Banner */}
      <div
        className="flex shrink-0 items-center justify-between gap-3 border-b border-[#B7CAE8] px-4 py-2.5"
        style={{
          background:
            'linear-gradient(180deg, #EBF3FE 0%, #D4E4FA 55%, #C4DAF8 100%)',
        }}
      >
        <div className="flex min-w-0 items-center gap-3">
          <XpMessengerIcon className="h-9 w-9 shrink-0" />
          <div className="min-w-0">
            <h3 className="truncate text-sm font-bold text-[#0D2E6B]">
              {PROFILE.owner}
            </h3>
            <p className="truncate text-xs text-[#2E589E]">
              {PROFILE.professionalIdentity}
            </p>
          </div>
        </div>
        <span className="hidden shrink-0 text-[11px] font-medium text-[#3B598C] sm:inline tabular-nums">
          {EXPERIENCES.length} work experiences
        </span>
      </div>

      {/* Main Split: Left Role List + Right Detail Pane */}
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden md:flex-row">
        {/* Left/Top Experience Navigation List */}
        <aside
          aria-label="Work Experience List"
          className="xp-scroll flex shrink-0 flex-row gap-1.5 overflow-x-auto border-b border-[#ACA899] bg-[#F1EFE2] p-2.5 md:w-64 md:flex-col md:overflow-x-hidden md:overflow-y-auto md:border-r md:border-b-0"
        >
          {EXPERIENCES.map((exp, idx) => {
            const isSelected = exp.id === activeExp.id;
            return (
              <button
                key={exp.id}
                type="button"
                onClick={() => {
                  setSelectedId(exp.id);
                  setIsLightboxOpen(false);
                }}
                className={`flex min-w-[200px] shrink-0 cursor-pointer flex-col rounded-[3px] border p-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[#245EDC] md:min-w-0 ${
                  isSelected
                    ? 'border-[#1B4DB3] bg-[#316AC5] text-white shadow-sm'
                    : 'border-[#D4D0C8] bg-white text-[#1A1A1A] hover:border-[#8BA8D9] hover:bg-[#EBF3FE]'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span
                    className={`text-[12.5px] leading-snug font-bold ${
                      isSelected ? 'text-white' : 'text-[#0D2E6B]'
                    }`}
                  >
                    {exp.position}
                  </span>
                  <span
                    className={`shrink-0 text-[10.5px] tabular-nums ${
                      isSelected ? 'text-blue-100' : 'text-[#6C7F9E]'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </div>
                <span
                  className={`mt-0.5 truncate text-[11.5px] font-medium ${
                    isSelected ? 'text-blue-100' : 'text-[#2A539B]'
                  }`}
                >
                  {exp.organization}
                </span>
                <span
                  className={`mt-1 text-[11px] tabular-nums ${
                    isSelected ? 'text-blue-100/90' : 'text-[#595750]'
                  }`}
                >
                  {exp.period}
                </span>
              </button>
            );
          })}
        </aside>

        {/* Right Scrollable Work Experience Detail */}
        <div className="xp-scroll min-h-0 flex-1 overflow-y-auto bg-white p-4 sm:p-6">
          <article className="mx-auto max-w-2xl space-y-5">
            {/* Role Header */}
            <header className="border-b border-[#D8E2F3] pb-4">
              <p className="text-xs font-semibold text-[#215DC6] tabular-nums">
                {activeExp.organization} · {activeExp.period}
              </p>
              <h4 className="mt-1 text-lg font-bold text-[#0D2E6B] sm:text-xl">
                {activeExp.position}
              </h4>
            </header>

            {/* Description & Responsibilities */}
            <section className="space-y-2.5">
              <h5 className="text-sm font-bold text-[#143C8A]">
                Responsibilities &amp; Contributions
              </h5>
              <ul className="list-disc space-y-2 pl-5 text-[13.5px] leading-relaxed text-[#222222]">
                {activeExp.responsibilities.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>

            {/* 1. UMKM Freelance Sales Administrator -> Prominent Dashboard Button */}
            {activeExp.linkedProjectNumber !== undefined && (
              <section className="border-t border-[#E3EAF6] pt-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border border-[#C7D7EE] bg-[#F4F7FC] p-3.5">
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#0D2E6B]">
                      Related Portfolio Project
                    </p>
                    <p className="mt-0.5 text-xs text-[#4A5E82]">
                      View the Business Operations &amp; Sales Dashboard project
                      inside My Portfolio.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenPortfolioProject(activeExp.linkedProjectNumber!)
                    }
                    className="xp-btn flex shrink-0 cursor-pointer items-center gap-2 rounded-[3px] px-4 py-2 text-xs font-bold"
                  >
                    <XpFolderIcon className="h-4 w-4 shrink-0" />
                    <span>Explore Dashboard Project</span>
                  </button>
                </div>
              </section>
            )}

            {/* 2 & 3. PT Sucofindo & Universitas Airlangga -> Supporting Documents Image Area */}
            {activeExp.supportingCertificate && (
              <section className="space-y-3 border-t border-[#E3EAF6] pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h5 className="text-sm font-bold text-[#143C8A]">
                      Supporting Documents
                    </h5>
                    <p className="mt-0.5 text-xs text-[#595750]">
                      {activeExp.supportingCertificate.title}
                    </p>
                  </div>

                  {/* Open Image & Download Image Controls */}
                  <div className="flex shrink-0 items-center gap-2">
                    {activeExp.supportingCertificate.imageUrl ? (
                      <>
                        <button
                          type="button"
                          onClick={() => setIsLightboxOpen(true)}
                          className="xp-btn cursor-pointer rounded-[2px] px-3 py-1 text-xs font-semibold"
                        >
                          Open Image
                        </button>
                        <a
                          href={activeExp.supportingCertificate.imageUrl}
                          download={
                            activeExp.supportingCertificate.downloadFileName
                          }
                          className="xp-btn rounded-[2px] px-3 py-1 text-xs font-bold no-underline"
                        >
                          Download
                        </a>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            handleUnavailableImage(
                              'Open Image',
                              activeExp.supportingCertificate!.expectedPath
                            )
                          }
                          className="xp-btn cursor-pointer rounded-[2px] px-3 py-1 text-xs font-semibold opacity-70"
                        >
                          Open Image
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleUnavailableImage(
                              'Download',
                              activeExp.supportingCertificate!.expectedPath
                            )
                          }
                          className="xp-btn cursor-pointer rounded-[2px] px-3 py-1 text-xs font-bold opacity-70"
                        >
                          Download
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {/* Windows XP Certificate Image Preview Container */}
                <div className="overflow-hidden border border-[#7F9DB9] bg-[#F8FAFE]">
                  <div className="flex items-center justify-between border-b border-[#C7D7EE] bg-[#ECE9D8] px-3 py-1.5 text-[11px] text-[#333333]">
                    <span className="font-semibold">Certificate Preview</span>
                    {activeExp.supportingCertificate.imageUrl ? (
                      <span className="text-[11px] text-[#595750]">
                        Click image to enlarge
                      </span>
                    ) : (
                      <span className="truncate font-xp-mono text-[10.5px] text-[#595750]">
                        {activeExp.supportingCertificate.expectedPath}
                      </span>
                    )}
                  </div>

                  {activeExp.supportingCertificate.imageUrl ? (
                    <button
                      type="button"
                      onClick={() => setIsLightboxOpen(true)}
                      className="block w-full cursor-pointer bg-white p-2 text-center focus-visible:outline-2 focus-visible:outline-[#245EDC]"
                    >
                      <img
                        src={activeExp.supportingCertificate.imageUrl}
                        alt={activeExp.supportingCertificate.title}
                        referrerPolicy="no-referrer"
                        className="mx-auto max-h-[340px] w-auto max-w-full border border-[#D8E2F3] object-contain transition-transform duration-150 hover:scale-[1.01]"
                      />
                    </button>
                  ) : (
                    <div className="flex min-h-[160px] flex-col items-center justify-center gap-1.5 px-4 py-6 text-center">
                      <p className="text-xs font-bold text-[#0D2E6B]">
                        Certificate Image Not Yet Uploaded
                      </p>
                      <p className="max-w-md text-[11.5px] leading-relaxed text-[#595750]">
                        This area is reserved for the verified certificate
                        image. Once uploaded to{' '}
                        <span className="font-xp-mono text-[#1A1A1A]">
                          {activeExp.supportingCertificate.expectedPath}
                        </span>{' '}
                        and linked in the configuration, the preview, Open
                        Image, and Download actions will activate automatically.
                      </p>
                    </div>
                  )}
                </div>
              </section>
            )}
          </article>
        </div>
      </div>

      {/* Bottom Messenger-style Status Strip */}
      <div className="flex h-6 shrink-0 items-center justify-between border-t border-[#ACA899] bg-[#E8F0FC] px-3 text-[11px] text-[#3B598C]">
        <span className="truncate">{activeExp.organization}</span>
        <span className="shrink-0 tabular-nums">{activeExp.period}</span>
      </div>

      {/* Certificate Lightbox Modal */}
      {activeExp.supportingCertificate?.imageUrl && isLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeExp.supportingCertificate.title}
          onClick={() => setIsLightboxOpen(false)}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="xp-window-frame-active flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-[8px] rounded-b-[4px] bg-[#ECE9D8]"
          >
            <div className="xp-titlebar-active flex h-[30px] shrink-0 items-center justify-between gap-2 px-2.5">
              <span className="xp-title-shadow truncate text-xs font-bold text-white">
                {activeExp.supportingCertificate.title}
              </span>
              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                aria-label="Close certificate preview"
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
                src={activeExp.supportingCertificate.imageUrl}
                alt={activeExp.supportingCertificate.title}
                referrerPolicy="no-referrer"
                className="max-h-[72vh] w-auto max-w-full object-contain"
              />
            </div>
            <div className="flex shrink-0 items-center justify-end gap-2 border-t border-[#ACA899] bg-[#ECE9D8] px-3 py-2 text-xs">
              <a
                href={activeExp.supportingCertificate.imageUrl}
                download={activeExp.supportingCertificate.downloadFileName}
                className="xp-btn rounded-[2px] px-3 py-1 font-semibold no-underline"
              >
                Download
              </a>
              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                className="xp-btn cursor-pointer rounded-[2px] px-3 py-1 font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

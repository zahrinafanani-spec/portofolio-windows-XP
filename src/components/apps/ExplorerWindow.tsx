import React, { useEffect, useMemo, useState } from 'react';
import {
  isRoleContributions,
  PROJECTS,
  ProjectItem,
} from '../../data/projects';
import {
  XpBackIcon,
  XpFolderIcon,
  XpForwardIcon,
  XpSearchIcon,
  XpUpFolderIcon,
} from '../XpIcons';

interface ExplorerWindowProps {
  onClose: () => void;
  onNotify: (title: string, message: string) => void;
  targetProjectRequest?: { projectNumber: number; requestId: number } | null;
}

export const ExplorerWindow: React.FC<ExplorerWindowProps> = ({
  onClose,
  onNotify,
  targetProjectRequest,
}) => {
  const [navState, setNavState] = useState<{
    history: (number | null)[];
    index: number;
  }>(() =>
    targetProjectRequest
      ? { history: [null, targetProjectRequest.projectNumber], index: 1 }
      : { history: [null], index: 0 }
  );
  const [showSidebar, setShowSidebar] = useState(true);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'icons' | 'details'>('icons');
  const [openMenu, setOpenMenu] = useState<'file' | 'view' | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const currentProjectNumber = navState.history[navState.index];
  const currentProject: ProjectItem | undefined = useMemo(
    () =>
      currentProjectNumber !== null
        ? PROJECTS.find((p) => p.number === currentProjectNumber)
        : undefined,
    [currentProjectNumber]
  );

  const inlineDocAssets = useMemo(
    () =>
      currentProject?.projectDocumentation?.flatMap(
        (doc) => doc.visualAssets ?? []
      ) ?? [],
    [currentProject]
  );

  const lightboxAssets = useMemo(
    () =>
      currentProject?.visualAssets && currentProject.visualAssets.length > 0
        ? currentProject.visualAssets
        : inlineDocAssets,
    [currentProject, inlineDocAssets]
  );

  useEffect(() => {
    if (!targetProjectRequest) return;
    const target = targetProjectRequest.projectNumber;
    setNavState((prev) => {
      if (prev.history[prev.index] === target) return prev;
      const nextHistory = prev.history.slice(0, prev.index + 1);
      nextHistory.push(target);
      return { history: nextHistory, index: nextHistory.length - 1 };
    });
    setOpenMenu(null);
    setLightboxIndex(null);
  }, [targetProjectRequest]);

  const navigateTo = (target: number | null) => {
    setNavState((prev) => {
      if (prev.history[prev.index] === target) return prev;
      const nextHistory = prev.history.slice(0, prev.index + 1);
      nextHistory.push(target);
      return { history: nextHistory, index: nextHistory.length - 1 };
    });
    setOpenMenu(null);
    setLightboxIndex(null);
  };

  const canGoBack = navState.index > 0;
  const canGoForward = navState.index < navState.history.length - 1;
  const canGoUp = currentProjectNumber !== null;

  const handleBack = () => {
    setNavState((prev) =>
      prev.index > 0 ? { ...prev, index: prev.index - 1 } : prev
    );
  };

  const handleForward = () => {
    setNavState((prev) =>
      prev.index < prev.history.length - 1
        ? { ...prev, index: prev.index + 1 }
        : prev
    );
  };

  const handleUp = () => {
    if (!canGoUp) return;
    navigateTo(null);
  };

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PROJECTS;
    return PROJECTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.projectOverview.toLowerCase().includes(q) ||
        p.toolsUsed.some((t) => t.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const addressText = currentProject
    ? `C:\\Zahrina\\My Portfolio\\${currentProject.title}`
    : 'C:\\Zahrina\\My Portfolio';

  return (
    <div
      className="flex h-full flex-col bg-[#ECE9D8] text-[#1A1A1A]"
      onClick={() => setOpenMenu(null)}
    >
      {/* Classic XP Menu Bar */}
      <div className="relative flex h-6 shrink-0 items-center gap-1 border-b border-[#D4D0C8] bg-[#ECE9D8] px-1.5 text-xs">
        <div className="relative">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setOpenMenu(openMenu === 'file' ? null : 'file');
            }}
            className={`cursor-pointer px-2 py-0.5 hover:bg-[#316AC5] hover:text-white ${
              openMenu === 'file' ? 'bg-[#316AC5] text-white' : ''
            }`}
          >
            File
          </button>
          {openMenu === 'file' && (
            <div className="absolute top-full left-0 z-30 w-40 border border-[#ACA899] bg-white py-1 shadow-md">
              <button
                type="button"
                onClick={() => navigateTo(null)}
                className="flex w-full cursor-pointer px-3 py-1 text-left text-xs hover:bg-[#316AC5] hover:text-white"
              >
                Root Folder
              </button>
              <div className="my-1 border-t border-[#E5E3DC]" />
              <button
                type="button"
                onClick={onClose}
                className="flex w-full cursor-pointer px-3 py-1 text-left text-xs hover:bg-[#316AC5] hover:text-white"
              >
                Close
              </button>
            </div>
          )}
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setOpenMenu(openMenu === 'view' ? null : 'view');
            }}
            className={`cursor-pointer px-2 py-0.5 hover:bg-[#316AC5] hover:text-white ${
              openMenu === 'view' ? 'bg-[#316AC5] text-white' : ''
            }`}
          >
            View
          </button>
          {openMenu === 'view' && (
            <div className="absolute top-full left-0 z-30 w-44 border border-[#ACA899] bg-white py-1 shadow-md">
              <button
                type="button"
                onClick={() => {
                  setViewMode('icons');
                  setOpenMenu(null);
                }}
                className="flex w-full cursor-pointer items-center justify-between px-3 py-1 text-left text-xs hover:bg-[#316AC5] hover:text-white"
              >
                <span>Tiles / Icons</span>
                {viewMode === 'icons' && <span>●</span>}
              </button>
              <button
                type="button"
                onClick={() => {
                  setViewMode('details');
                  setOpenMenu(null);
                }}
                className="flex w-full cursor-pointer items-center justify-between px-3 py-1 text-left text-xs hover:bg-[#316AC5] hover:text-white"
              >
                <span>Details List</span>
                {viewMode === 'details' && <span>●</span>}
              </button>
              <div className="my-1 border-t border-[#E5E3DC]" />
              <button
                type="button"
                onClick={() => {
                  setShowSidebar((s) => !s);
                  setOpenMenu(null);
                }}
                className="flex w-full cursor-pointer items-center justify-between px-3 py-1 text-left text-xs hover:bg-[#316AC5] hover:text-white"
              >
                <span>Folders Sidebar</span>
                {showSidebar && <span>✓</span>}
              </button>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() =>
            onNotify(
              'Explorer Help',
              'Select any project folder to inspect Zahrina’s portfolio case studies, contributions, and tools.'
            )
          }
          className="cursor-pointer px-2 py-0.5 hover:bg-[#316AC5] hover:text-white"
        >
          Help
        </button>
      </div>

      {/* Standard Buttons Toolbar */}
      <div className="flex shrink-0 flex-wrap items-center gap-1 border-b border-[#D4D0C8] bg-[#ECE9D8] px-2 py-1">
        <button
          type="button"
          onClick={handleBack}
          disabled={!canGoBack}
          className="flex cursor-pointer items-center gap-1 rounded-[3px] border border-transparent px-2 py-1 text-xs hover:border-[#B5B0A1] hover:bg-[#F5F3EB] disabled:cursor-default disabled:opacity-45"
          title="Back"
        >
          <XpBackIcon className="h-4 w-4" />
          <span className="whitespace-nowrap">Back</span>
        </button>

        <button
          type="button"
          onClick={handleForward}
          disabled={!canGoForward}
          className="flex cursor-pointer items-center gap-1 rounded-[3px] border border-transparent px-2 py-1 text-xs hover:border-[#B5B0A1] hover:bg-[#F5F3EB] disabled:cursor-default disabled:opacity-45"
          title="Forward"
        >
          <XpForwardIcon className="h-4 w-4" />
          <span className="hidden whitespace-nowrap sm:inline">Forward</span>
        </button>

        <button
          type="button"
          onClick={handleUp}
          disabled={!canGoUp}
          className="flex cursor-pointer items-center gap-1 rounded-[3px] border border-transparent px-2 py-1 text-xs hover:border-[#B5B0A1] hover:bg-[#F5F3EB] disabled:cursor-default disabled:opacity-45"
          title="Up One Level"
        >
          <XpUpFolderIcon className="h-4 w-4" />
          <span className="whitespace-nowrap">Up</span>
        </button>

        <div className="mx-1 h-5 w-px bg-[#C7C3B6]" />

        <button
          type="button"
          onClick={() => setShowSearch((s) => !s)}
          className={`flex cursor-pointer items-center gap-1 rounded-[3px] border px-2 py-1 text-xs ${
            showSearch
              ? 'border-[#7F9DB9] bg-[#DFDAD0] font-semibold shadow-inner'
              : 'border-transparent hover:border-[#B5B0A1] hover:bg-[#F5F3EB]'
          }`}
        >
          <XpSearchIcon className="h-4 w-4" />
          <span className="whitespace-nowrap">Search</span>
        </button>

        <button
          type="button"
          onClick={() => setShowSidebar((s) => !s)}
          className={`flex cursor-pointer items-center gap-1 rounded-[3px] border px-2 py-1 text-xs ${
            showSidebar
              ? 'border-[#7F9DB9] bg-[#DFDAD0] font-semibold shadow-inner'
              : 'border-transparent hover:border-[#B5B0A1] hover:bg-[#F5F3EB]'
          }`}
        >
          <XpFolderIcon className="h-4 w-4" />
          <span className="whitespace-nowrap">Folders</span>
        </button>
      </div>

      {/* Address Bar */}
      <div className="flex shrink-0 items-center gap-2 border-b border-[#ACA899] bg-[#ECE9D8] px-2.5 py-1 text-xs">
        <span className="shrink-0 text-[#595750]">Address</span>
        <div className="flex min-w-0 flex-1 items-center gap-1.5 border border-[#7F9DB9] bg-white px-2 py-0.5">
          <XpFolderIcon className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate font-xp text-xs text-[#1A1A1A]">
            {addressText}
          </span>
        </div>
      </div>

      {/* Optional Search Strip */}
      {showSearch && (
        <div className="flex shrink-0 items-center gap-2 border-b border-[#C7C3B6] bg-[#F5F3EB] px-3 py-1.5 text-xs">
          <label htmlFor="xp-portfolio-search" className="shrink-0 font-semibold text-[#215DC6]">
            Filter projects:
          </label>
          <input
            id="xp-portfolio-search"
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (currentProjectNumber !== null) {
                navigateTo(null);
              }
            }}
            placeholder="Search by title, category, overview, or tool..."
            className="min-w-0 flex-1 border border-[#7F9DB9] bg-white px-2 py-1 text-xs focus:outline-1 focus:outline-[#245EDC]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="xp-btn cursor-pointer rounded-[2px] px-2.5 py-0.5 text-xs"
            >
              Clear
            </button>
          )}
        </div>
      )}

      {/* Main Split Body: Left Task/Folders Pane + Right Content */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        {showSidebar && (
          <aside className="xp-task-pane xp-scroll hidden w-52 shrink-0 flex-col gap-3 overflow-y-auto p-3 text-xs md:flex">
            {/* Folder Tree Card */}
            <div className="flex min-h-[140px] flex-1 flex-col overflow-hidden rounded-t-[4px] border border-white/60 bg-[#D6DFF7]">
              <div className="xp-task-card-header shrink-0 px-2.5 py-1.5 font-bold">
                Project Folders
              </div>
              <div className="xp-scroll flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto p-1.5">
                <button
                  type="button"
                  onClick={() => navigateTo(null)}
                  className={`flex shrink-0 cursor-pointer items-center gap-1.5 rounded-[2px] px-1.5 py-1 text-left ${
                    currentProjectNumber === null
                      ? 'bg-[#316AC5] font-semibold text-white'
                      : 'text-[#143C8A] hover:underline'
                  }`}
                >
                  <XpFolderIcon className="h-4 w-4 shrink-0" />
                  <span className="truncate">All Projects (9)</span>
                </button>
                {PROJECTS.map((proj) => {
                  const active = currentProjectNumber === proj.number;
                  return (
                    <button
                      key={proj.number}
                      type="button"
                      onClick={() => navigateTo(proj.number)}
                      className={`flex shrink-0 cursor-pointer items-center gap-1.5 rounded-[2px] px-1.5 py-1 text-left ${
                        active
                          ? 'bg-[#316AC5] font-semibold text-white'
                          : 'text-[#143C8A] hover:underline'
                      }`}
                    >
                      <XpFolderIcon className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{proj.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Details Card */}
            <div className="shrink-0 overflow-hidden rounded-t-[4px] border border-white/60 bg-[#D6DFF7]">
              <div className="xp-task-card-header px-2.5 py-1.5 font-bold">
                Details
              </div>
              <div className="space-y-1.5 p-2.5 text-[11px] leading-relaxed text-[#1B336B]">
                {currentProject ? (
                  <>
                    <p className="font-bold text-[#0F2B66]">
                      {currentProject.title}
                    </p>
                    <p className="text-[#274B94]">{currentProject.category}</p>
                    <p>Tools: {currentProject.toolsUsed.join(', ')}</p>
                  </>
                ) : (
                  <>
                    <p className="font-bold text-[#0F2B66]">My Portfolio</p>
                    <p>9 project folders</p>
                    <p>
                      Select any folder to inspect project overview,
                      contributions, key value, and tools used.
                    </p>
                  </>
                )}
              </div>
            </div>
          </aside>
        )}

        {/* Right Scrollable Content Area */}
        <div className="xp-scroll min-h-0 flex-1 overflow-y-auto bg-white p-4 sm:p-6">
          {currentProject ? (
            <article className="mx-auto max-w-3xl space-y-6">
              {/* Project Header */}
              <header className="border-b border-[#D8E2F3] pb-4">
                <p className="mb-1 text-xs font-semibold tracking-wider text-[#215DC6]">
                  Project {String(currentProject.number).padStart(2, '0')} ·{' '}
                  {currentProject.category}
                </p>
                <h3 className="text-xl font-bold text-[#0D2E6B] sm:text-2xl">
                  {currentProject.title}
                </h3>
              </header>

              {/* Project Overview */}
              <section className="space-y-1.5">
                <h4 className="text-sm font-bold text-[#143C8A]">
                  Project Overview
                </h4>
                <p className="text-[14px] leading-relaxed text-[#222222]">
                  {currentProject.projectOverview}
                </p>
              </section>

              {/* My Contributions */}
              <section className="space-y-2.5">
                <h4 className="text-sm font-bold text-[#143C8A]">
                  My Contributions
                </h4>
                {isRoleContributions(currentProject.myContributions) ? (
                  <div className="space-y-4">
                    {currentProject.myContributions.map((group) => (
                      <div
                        key={group.role}
                        className="border border-[#D8E2F3] bg-[#F8FAFE] p-3.5"
                      >
                        <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
                          <h5 className="text-[13px] font-bold text-[#0D2E6B]">
                            {group.role}
                          </h5>
                          {group.period && (
                            <span className="text-xs font-medium text-[#4A6495]">
                              {group.period}
                            </span>
                          )}
                        </div>
                        <ul className="list-disc space-y-1.5 pl-5 text-[13.5px] leading-relaxed text-[#222222]">
                          {group.items.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : (
                  <ul className="list-disc space-y-1.5 pl-5 text-[14px] leading-relaxed text-[#222222]">
                    {currentProject.myContributions.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>

              {/* Project Documentation (inline per subproject, e.g., Project 2) */}
              {currentProject.projectDocumentation &&
                currentProject.projectDocumentation.length > 0 && (
                  <section className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-[#143C8A]">
                        Project Documentation
                      </h4>
                      {inlineDocAssets.length > 0 && (
                        <span className="text-[11px] text-[#595750]">
                          Click image to enlarge
                        </span>
                      )}
                    </div>
                    <div className="space-y-4">
                      {currentProject.projectDocumentation.map((doc) => (
                        <div
                          key={doc.title}
                          className="space-y-3 border border-[#D8E2F3] bg-[#F8FAFE] p-3.5 sm:p-4"
                        >
                          <div>
                            <p className="text-[13.5px] font-bold text-[#0D2E6B]">
                              {doc.title}
                            </p>
                            <p className="mt-1 text-[13px] leading-relaxed text-[#333333]">
                              {doc.description}
                            </p>
                          </div>

                          {doc.visualAssets && doc.visualAssets.length > 0 && (
                            <div
                              className={`grid gap-3 pt-1 ${
                                doc.visualAssets.length > 1
                                  ? 'grid-cols-1 sm:grid-cols-2'
                                  : 'grid-cols-1'
                              }`}
                            >
                              {doc.visualAssets.map((asset) => {
                                const globalIdx = lightboxAssets.findIndex(
                                  (item) =>
                                    item.src === asset.src &&
                                    item.caption === asset.caption
                                );
                                return (
                                  <button
                                    key={asset.src}
                                    type="button"
                                    onClick={() =>
                                      setLightboxIndex(
                                        globalIdx >= 0 ? globalIdx : 0
                                      )
                                    }
                                    className={`group flex cursor-pointer flex-col overflow-hidden border border-[#C9D8EE] bg-white text-left transition-colors hover:border-[#316AC5] focus-visible:outline-2 focus-visible:outline-[#245EDC] ${
                                      doc.visualAssets!.length === 1
                                        ? 'max-w-lg'
                                        : ''
                                    }`}
                                  >
                                    <div className="flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#EEF3FC] p-1.5">
                                      <img
                                        src={asset.src}
                                        alt={asset.caption}
                                        referrerPolicy="no-referrer"
                                        className="max-h-full max-w-full object-contain transition-transform duration-150 group-hover:scale-[1.02]"
                                      />
                                    </div>
                                    <span className="border-t border-[#E3EAF6] bg-[#F8FAFE] px-2.5 py-2 text-[11.5px] font-medium text-[#143C8A] group-hover:underline">
                                      {asset.caption}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>
                )}

              {/* Key Value / Key Values */}
              {currentProject.keyValue && (
                <section className="space-y-1.5">
                  <h4 className="text-sm font-bold text-[#143C8A]">
                    Key Value
                  </h4>
                  <p className="border border-[#D8E2F3] bg-[#F4F7FC] p-3.5 text-[14px] leading-relaxed text-[#1A1A1A]">
                    {currentProject.keyValue}
                  </p>
                </section>
              )}

              {currentProject.keyValues && (
                <section className="space-y-2">
                  <h4 className="text-sm font-bold text-[#143C8A]">
                    Key Values
                  </h4>
                  <ul className="grid grid-cols-1 gap-1.5 border border-[#D8E2F3] bg-[#F4F7FC] p-3.5 text-[13.5px] text-[#1A1A1A] sm:grid-cols-2">
                    {currentProject.keyValues.map((val) => (
                      <li key={val} className="flex items-start gap-2">
                        <span aria-hidden="true" className="text-[#215DC6]">
                          •
                        </span>
                        <span>{val}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Tools Used */}
              <section className="space-y-1.5">
                <h4 className="text-sm font-bold text-[#143C8A]">Tools Used</h4>
                <p className="text-[14px] font-medium text-[#222222]">
                  {currentProject.toolsUsed.join(' · ')}
                </p>
              </section>

              {/* Visual Documentation */}
              {currentProject.visualAssets &&
              currentProject.visualAssets.length > 0 ? (
                <section className="space-y-3 border-t border-[#E5E3DC] pt-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-[#143C8A]">
                      Visual Documentation
                    </h4>
                    <span className="text-[11px] text-[#595750]">
                      Click image to enlarge
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {currentProject.visualAssets.map((asset, idx) =>
                      asset.externalUrl ? (
                        <a
                          key={asset.src}
                          href={asset.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex cursor-pointer flex-col overflow-hidden border border-[#C9D8EE] bg-[#F8FAFE] text-left no-underline transition-colors hover:border-[#316AC5] focus-visible:outline-2 focus-visible:outline-[#245EDC]"
                        >
                          <div className="flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#EEF3FC] p-1">
                            <img
                              src={asset.src}
                              alt={asset.caption}
                              referrerPolicy="no-referrer"
                              className="max-h-full max-w-full object-contain transition-transform duration-150 group-hover:scale-[1.02]"
                            />
                          </div>
                          <span className="flex items-center justify-between gap-2 px-2.5 py-2 text-[11.5px] font-medium text-[#143C8A] group-hover:underline">
                            <span>{asset.caption}</span>
                            <span className="shrink-0 text-[10.5px] text-[#316AC5]">
                              Open ↗
                            </span>
                          </span>
                        </a>
                      ) : (
                        <button
                          key={asset.src}
                          type="button"
                          onClick={() => setLightboxIndex(idx)}
                          className="group flex cursor-pointer flex-col overflow-hidden border border-[#C9D8EE] bg-[#F8FAFE] text-left transition-colors hover:border-[#316AC5] focus-visible:outline-2 focus-visible:outline-[#245EDC]"
                        >
                          <div className="flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#EEF3FC] p-1">
                            <img
                              src={asset.src}
                              alt={asset.caption}
                              referrerPolicy="no-referrer"
                              className="max-h-full max-w-full object-contain transition-transform duration-150 group-hover:scale-[1.02]"
                            />
                          </div>
                          <span className="px-2.5 py-2 text-[11.5px] font-medium text-[#143C8A] group-hover:underline">
                            {asset.caption}
                          </span>
                        </button>
                      )
                    )}
                  </div>
                </section>
              ) : inlineDocAssets.length === 0 ? (
                <section className="border-t border-[#E5E3DC] pt-3 text-xs text-[#666666]">
                  Visual documentation assets: Not yet supplied.
                </section>
              ) : null}

              {/* Footer Navigation between projects */}
              <footer className="flex items-center justify-between border-t border-[#D8E2F3] pt-4">
                <button
                  type="button"
                  onClick={() => navigateTo(null)}
                  className="xp-btn cursor-pointer rounded-[3px] px-3 py-1 text-xs font-medium"
                >
                  ← All Projects
                </button>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={currentProject.number <= 1}
                    onClick={() => navigateTo(currentProject.number - 1)}
                    className="xp-btn cursor-pointer rounded-[3px] px-3 py-1 text-xs disabled:cursor-default disabled:opacity-45"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    disabled={currentProject.number >= PROJECTS.length}
                    onClick={() => navigateTo(currentProject.number + 1)}
                    className="xp-btn cursor-pointer rounded-[3px] px-3 py-1 text-xs disabled:cursor-default disabled:opacity-45"
                  >
                    Next
                  </button>
                </div>
              </footer>
            </article>
          ) : (
            /* Root Folder Listing */
            <div>
              <div className="mb-3 flex items-center justify-between border-b border-[#E5E3DC] pb-2">
                <h3 className="text-sm font-bold text-[#0D2E6B]">
                  Portfolio Projects ({filteredProjects.length})
                </h3>
                <span className="text-xs text-[#595750]">
                  Click a folder to open
                </span>
              </div>

              {filteredProjects.length === 0 ? (
                <div className="py-10 text-center text-xs text-[#595750]">
                  No project folders match &ldquo;{searchQuery}&rdquo;.
                </div>
              ) : viewMode === 'icons' ? (
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredProjects.map((project) => (
                    <button
                      key={project.number}
                      type="button"
                      onClick={() => navigateTo(project.number)}
                      className="group flex cursor-pointer items-start gap-3 rounded-[3px] border border-transparent p-2.5 text-left transition-colors hover:border-[#98B8E8] hover:bg-[#EBF3FE] focus-visible:border-[#316AC5] focus-visible:bg-[#EBF3FE] focus-visible:outline-none"
                    >
                      <XpFolderIcon className="h-10 w-10 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-[12.5px] leading-snug font-bold text-[#143C8A] group-hover:underline">
                          {project.title}
                        </p>
                        <p className="mt-0.5 truncate text-[11px] text-[#595750]">
                          {project.category}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#C7C3B6] bg-[#F5F3EB] text-[#4A4842]">
                      <th className="px-2 py-1.5 font-semibold">Name</th>
                      <th className="px-2 py-1.5 font-semibold">Category</th>
                      <th className="hidden px-2 py-1.5 font-semibold sm:table-cell">
                        Tools Used
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EEECE4]">
                    {filteredProjects.map((project) => (
                      <tr
                        key={project.number}
                        onClick={() => navigateTo(project.number)}
                        className="cursor-pointer hover:bg-[#316AC5] hover:text-white"
                      >
                        <td className="flex items-center gap-2 px-2 py-2 font-medium">
                          <XpFolderIcon className="h-4 w-4 shrink-0" />
                          <span>{project.title}</span>
                        </td>
                        <td className="px-2 py-2">{project.category}</td>
                        <td className="hidden px-2 py-2 sm:table-cell">
                          {project.toolsUsed.join(', ')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Status Bar */}
      <div className="flex h-6 shrink-0 items-center justify-between border-t border-[#ACA899] bg-[#ECE9D8] px-3 text-[11px] text-[#4A4842] tabular-nums">
        <span>
          {currentProject
            ? `Project ${currentProject.number} of ${PROJECTS.length}`
            : `${filteredProjects.length} object(s)`}
        </span>
        <span>My Computer</span>
      </div>

      {/* Lightbox Image Viewer Modal */}
      {lightboxIndex !== null && lightboxAssets[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxAssets[lightboxIndex].caption}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="xp-window-frame-active flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-[8px] rounded-b-[4px] bg-[#ECE9D8]"
          >
            <div className="xp-titlebar-active flex h-[30px] shrink-0 items-center justify-between gap-2 px-2.5">
              <span className="xp-title-shadow truncate text-xs font-bold text-white">
                {lightboxAssets[lightboxIndex].caption}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close image preview"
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
                src={lightboxAssets[lightboxIndex].src}
                alt={lightboxAssets[lightboxIndex].caption}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-auto max-w-full object-contain"
              />
            </div>
            <div className="flex shrink-0 items-center justify-between border-t border-[#ACA899] bg-[#ECE9D8] px-3 py-2 text-xs">
              <span className="text-[#4A4842] tabular-nums">
                Image {lightboxIndex + 1} of {lightboxAssets.length}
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
                  disabled={lightboxIndex >= lightboxAssets.length - 1}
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

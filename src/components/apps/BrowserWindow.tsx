import React, { useState } from 'react';
import { PROFILE } from '../../data/profile';
import { CONNECT_CONTENT } from '../../data/socialLinks';
import { XpBackIcon, XpBrowserIcon, XpForwardIcon } from '../XpIcons';

interface BrowserWindowProps {
  onNotify: (title: string, message: string) => void;
}

export const BrowserWindow: React.FC<BrowserWindowProps> = ({ onNotify }) => {
  const [refreshTick, setRefreshTick] = useState(0);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(label);
      onNotify('Copied', `${label} copied to clipboard.`);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      onNotify('Clipboard Unavailable', `Please copy manually: ${value}`);
    }
  };

  return (
    <div className="flex h-full flex-col bg-[#ECE9D8] text-[#1A1A1A]">
      {/* IE6-style Toolbar */}
      <div className="flex shrink-0 flex-wrap items-center gap-1.5 border-b border-[#D4D0C8] bg-[#ECE9D8] px-2 py-1 text-xs">
        <button
          type="button"
          onClick={() => setRefreshTick((t) => t + 1)}
          className="flex cursor-pointer items-center gap-1 rounded-[3px] border border-transparent px-2 py-1 hover:border-[#B5B0A1] hover:bg-[#F5F3EB]"
          title="Refresh"
        >
          <XpBackIcon className="h-4 w-4 opacity-50" />
          <span className="text-[#666666]">Back</span>
        </button>
        <button
          type="button"
          disabled
          className="flex items-center gap-1 rounded-[3px] px-2 py-1 opacity-45"
        >
          <XpForwardIcon className="h-4 w-4" />
        </button>

        <div className="mx-1 h-5 w-px bg-[#C7C3B6]" />

        <button
          type="button"
          onClick={() => {
            setRefreshTick((t) => t + 1);
            onNotify('Internet Explorer', 'Page refreshed.');
          }}
          className="xp-btn cursor-pointer rounded-[2px] px-2.5 py-0.5 text-xs"
        >
          Refresh
        </button>
      </div>

      {/* Address Bar */}
      <div className="flex shrink-0 items-center gap-2 border-b border-[#ACA899] bg-[#ECE9D8] px-2.5 py-1 text-xs">
        <span className="shrink-0 text-[#595750]">Address</span>
        <div className="flex min-w-0 flex-1 items-center gap-1.5 border border-[#7F9DB9] bg-white px-2 py-0.5">
          <XpBrowserIcon className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate text-xs">
            https://zahrinafanani.portfolio/connect
          </span>
        </div>
      </div>

      {/* Web Page Viewport */}
      <div
        key={refreshTick}
        className="xp-scroll min-h-0 flex-1 overflow-y-auto bg-white p-5 sm:p-8"
      >
        <div className="mx-auto max-w-2xl space-y-6">
          <header className="border-b border-[#D8E2F3] pb-5">
            <p className="text-xs font-semibold text-[#215DC6]">
              {PROFILE.owner} · {PROFILE.professionalIdentity}
            </p>
            <h3
              className="mt-2 text-2xl font-bold tracking-tight text-[#0D2E6B] sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              {CONNECT_CONTENT.headline}
            </h3>
            <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#333333]">
              {CONNECT_CONTENT.description}
            </p>
          </header>

          {/* Direct Contact Channels */}
          <div className="divide-y divide-[#E3EAF6] border border-[#C9D8EE] bg-[#F8FAFE]">
            {/* Email */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#595750]">Email</p>
                <a
                  href={`mailto:${CONNECT_CONTENT.contacts.email}`}
                  className="mt-0.5 block truncate text-sm font-bold text-[#143C8A] underline hover:text-[#0B2354]"
                >
                  {CONNECT_CONTENT.contacts.email}
                </a>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    handleCopy('Email', CONNECT_CONTENT.contacts.email)
                  }
                  className="xp-btn cursor-pointer rounded-[2px] px-2.5 py-1 text-xs"
                >
                  {copiedKey === 'Email' ? 'Copied' : 'Copy'}
                </button>
                <a
                  href={`mailto:${CONNECT_CONTENT.contacts.email}`}
                  className="xp-btn rounded-[2px] px-3 py-1 text-xs font-semibold no-underline"
                >
                  Send Email
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#595750]">Phone</p>
                <a
                  href={`tel:${CONNECT_CONTENT.contacts.phone.replace(/[^+\d]/g, '')}`}
                  className="mt-0.5 block text-sm font-bold text-[#143C8A] underline hover:text-[#0B2354] tabular-nums"
                >
                  {CONNECT_CONTENT.contacts.phone}
                </a>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    handleCopy('Phone', CONNECT_CONTENT.contacts.phone)
                  }
                  className="xp-btn cursor-pointer rounded-[2px] px-2.5 py-1 text-xs"
                >
                  {copiedKey === 'Phone' ? 'Copied' : 'Copy'}
                </button>
                <a
                  href={`tel:${CONNECT_CONTENT.contacts.phone.replace(/[^+\d]/g, '')}`}
                  className="xp-btn rounded-[2px] px-3 py-1 text-xs font-semibold no-underline"
                >
                  Call
                </a>
              </div>
            </div>

            {/* LinkedIn */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#595750]">LinkedIn</p>
                <a
                  href={CONNECT_CONTENT.contacts.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 block truncate text-sm font-bold text-[#143C8A] underline hover:text-[#0B2354]"
                >
                  {CONNECT_CONTENT.contacts.linkedin}
                </a>
              </div>
              <a
                href={CONNECT_CONTENT.contacts.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="xp-btn shrink-0 rounded-[2px] px-3 py-1 text-xs font-semibold no-underline"
              >
                Open Profile
              </a>
            </div>

            {/* Instagram */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#595750]">Instagram</p>
                <a
                  href={CONNECT_CONTENT.contacts.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 block truncate text-sm font-bold text-[#143C8A] underline hover:text-[#0B2354]"
                >
                  {CONNECT_CONTENT.contacts.instagram}
                </a>
              </div>
              <a
                href={CONNECT_CONTENT.contacts.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="xp-btn shrink-0 rounded-[2px] px-3 py-1 text-xs font-semibold no-underline"
              >
                Open Profile
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* IE Status Bar */}
      <div className="flex h-6 shrink-0 items-center justify-between border-t border-[#ACA899] bg-[#ECE9D8] px-3 text-[11px] text-[#4A4842]">
        <span>Done</span>
        <span>Internet</span>
      </div>
    </div>
  );
};

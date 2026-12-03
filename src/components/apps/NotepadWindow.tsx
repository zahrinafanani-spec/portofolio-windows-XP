import React, { useMemo, useState } from 'react';
import { CV_CONFIG } from '../../data/cv';

interface NotepadWindowProps {
  onClose: () => void;
  onNotify: (title: string, message: string) => void;
}

export const NotepadWindow: React.FC<NotepadWindowProps> = ({
  onClose,
  onNotify,
}) => {
  const [wordWrap, setWordWrap] = useState(true);
  const [openMenu, setOpenMenu] = useState<'file' | 'edit' | 'format' | null>(
    null
  );

  const documentText = useMemo(() => {
    const lines = [
      'ZAHRINA SALMADINA FANANI',
      '+62 823-3511-2584 | zahrinafanani.work@gmail.com | www.linkedin.com/in/zahrinasalmadinafanani',
      'Surabaya, Indonesia',
      '',
      '------------------------------------------------------------',
      'PROFESSIONAL SUMMARY',
      '------------------------------------------------------------',
      'Diploma graduate in Digital Office Management from Universitas Airlangga (GPA 3.64/4.00) with hands-on internship experience in office administration, Human Resources & General Affairs (HRGA), and Quality, Safety, Health & Environment (QSHE). Skilled in document management, employee administration, occupational health and safety (OHS) documentation, and operational support. Proficient in digital tools and AI-assisted development to build practical solutions that streamline day-to-day work.',
      '',
      '------------------------------------------------------------',
      'EDUCATION',
      '------------------------------------------------------------',
      'Universitas Airlangga, Surabaya | Aug 2022 - May 2026',
      'Bachelor of Applied Science (D4) in Digital Office Management, GPA 3.64/4.00',
      'Thesis: "Chatbot Development for Customer Relationship Management (CRM) at PT Sucofindo Surabaya"',
      '',
      '------------------------------------------------------------',
      'WORK EXPERIENCE',
      '------------------------------------------------------------',
      'Small Business (UMKM), Surabaya | Sep 2026 - Oct 2026',
      'Freelance Sales Administrator',
      '• Developed a web-based dashboard to track sales, purchasing, inventory, and financial transactions for the business.',
      '• Designed data-entry and monitoring workflows to support daily sales administration.',
      '• Entered, updated, and managed sales data accurately and systematically.',
      '• Prepared, reviewed, and archived sales administration documents, including purchase orders and invoices.',
      '',
      'PT Sucofindo, Surabaya | Aug 2025 - Dec 2025',
      'Business Support Intern',
      '• Compiled daily and monthly attendance records for 113 employees to support personnel administration and attendance monitoring.',
      '• Processed employee medical reimbursement claims and assisted with administrative data entry for the General Affairs function.',
      '• Entered Job Safety Analysis (JSA) data and safety parameters, and helped prepare OHS documents, including induction materials and inspection reports.',
      '• Developed presentation materials for weekly safety talks to support workplace safety communication.',
      '• Logged incoming and outgoing correspondence and prepared documents for management signature.',
      '• Supported the preparation of executive meeting minutes and the company profile draft, and contributed to developing a company chatbot prototype.',
      '',
      'Universitas Airlangga Secretariat, Surabaya | May 2025 - Dec 2025',
      'Administrative Intern',
      '• Recorded, managed, and distributed incoming and outgoing correspondence for internal university communication and external organizations.',
      '• Organized official letters and administrative documents to ensure systematic filing and easy retrieval.',
      '• Supported operational coordination and on-site execution of various official university events.',
      '',
      'Shopee | Jul 2022 - Apr 2024',
      'Online Store Owner',
      '• Managed day-to-day online store operations, including stock monitoring, product information updates, order processing, and shipping coordination.',
      '• Handled customer inquiries and tracked transactions through to order completion.',
      '',
      '------------------------------------------------------------',
      'ORGANIZATIONAL EXPERIENCE',
      '------------------------------------------------------------',
      'Digital Office Management Student Association (Himpunan Mahasiswa Manajemen Perkantoran) | Jan 2023 - Dec 2023',
      'Secretary',
      '• Managed secretarial administration, including correspondence, meeting minutes, and systematic document archiving, to support smooth organizational operations.',
      '• Coordinated with multiple divisions to collect data and compile mid-year and year-end accountability reports, ensuring complete documentation and accurate reporting.',
      '',
      'Vocational Faculty New Student Orientation (PKKMB) 2023 | Jun 2023 - Aug 2023',
      'Public Relations Coordinator',
      '• Led the Public Relations team in welcoming approximately 2,100 new students from 19 study programs to ensure smooth event execution.',
      '• Managed communication and coordination with speakers, committee members, and external parties to ensure technical readiness and operational continuity.',
      '',
      "Vocational Faculty Dean's Cup | Aug 2023 - Oct 2023",
      'Sponsorship Team',
      '• Drafted sponsorship proposals, identified prospective corporate partners, and negotiated branding packages to support event funding.',
      '',
      'INFINITY International Conference | Oct 2024',
      'Event Support',
      '• Supported operations for an international conference with participants from more than 10 countries through technical preparation, session schedule coordination, and virtual meeting room management.',
      '• Facilitated communication with and welcomed international speakers and participants, supporting cross-country coordination and a professional event experience.',
      '',
      '------------------------------------------------------------',
      'SKILLS, CERTIFICATION & ADDITIONAL INFORMATION',
      '------------------------------------------------------------',
      'Core Competencies: Office Administration, Document Control, Data Management & Reporting, HRGA Administration, Operational Coordination, AI-Driven Digital Solutions',
      'Technical Skills: Microsoft Office, Google Workspace, Canva, CapCut, Notion, Chatbot Prototyping, Vibe Coding',
      'Languages: Indonesian (Native); English (ELPT score: 475)',
      'Certification: JobReady - Employability Skills, Wadhwani Foundation',
    ];
    return lines.join('\n');
  }, []);

  const handleDownloadClick = () => {
    if (!CV_CONFIG.verifiedUrl) {
      onNotify('Curriculum Vitae', CV_CONFIG.unavailableMessage);
      return;
    }
    const anchor = document.createElement('a');
    anchor.href = CV_CONFIG.verifiedUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.click();
    onNotify('Curriculum Vitae', 'Opening CV folder in Google Drive...');
  };

  const handleCopyAll = async () => {
    try {
      await navigator.clipboard.writeText(documentText);
      onNotify('Zahrina_CV.txt', 'CV text copied to clipboard.');
    } catch {
      onNotify('Zahrina_CV.txt', 'Unable to access clipboard in this browser.');
    }
    setOpenMenu(null);
  };

  return (
    <div
      className="flex h-full flex-col bg-[#ECE9D8] text-[#1A1A1A]"
      onClick={() => setOpenMenu(null)}
    >
      {/* Classic Notepad Menu Bar */}
      <div className="relative flex h-6 shrink-0 items-center justify-between border-b border-[#D4D0C8] bg-[#ECE9D8] px-1.5 text-xs">
        <div className="flex items-center gap-1">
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
                  onClick={() => {
                    handleDownloadClick();
                    setOpenMenu(null);
                  }}
                  className="flex w-full cursor-pointer px-3 py-1 text-left text-xs hover:bg-[#316AC5] hover:text-white"
                >
                  {CV_CONFIG.downloadLabel}
                </button>
                <div className="my-1 border-t border-[#E5E3DC]" />
                <button
                  type="button"
                  onClick={onClose}
                  className="flex w-full cursor-pointer px-3 py-1 text-left text-xs hover:bg-[#316AC5] hover:text-white"
                >
                  Exit
                </button>
              </div>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setOpenMenu(openMenu === 'edit' ? null : 'edit');
              }}
              className={`cursor-pointer px-2 py-0.5 hover:bg-[#316AC5] hover:text-white ${
                openMenu === 'edit' ? 'bg-[#316AC5] text-white' : ''
              }`}
            >
              Edit
            </button>
            {openMenu === 'edit' && (
              <div className="absolute top-full left-0 z-30 w-40 border border-[#ACA899] bg-white py-1 shadow-md">
                <button
                  type="button"
                  onClick={handleCopyAll}
                  className="flex w-full cursor-pointer px-3 py-1 text-left text-xs hover:bg-[#316AC5] hover:text-white"
                >
                  Copy All Text
                </button>
              </div>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setOpenMenu(openMenu === 'format' ? null : 'format');
              }}
              className={`cursor-pointer px-2 py-0.5 hover:bg-[#316AC5] hover:text-white ${
                openMenu === 'format' ? 'bg-[#316AC5] text-white' : ''
              }`}
            >
              Format
            </button>
            {openMenu === 'format' && (
              <div className="absolute top-full left-0 z-30 w-40 border border-[#ACA899] bg-white py-1 shadow-md">
                <button
                  type="button"
                  onClick={() => {
                    setWordWrap((w) => !w);
                    setOpenMenu(null);
                  }}
                  className="flex w-full cursor-pointer items-center justify-between px-3 py-1 text-left text-xs hover:bg-[#316AC5] hover:text-white"
                >
                  <span>Word Wrap</span>
                  {wordWrap && <span>✓</span>}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Action Strip */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleCopyAll}
            className="xp-btn cursor-pointer rounded-[2px] px-2 py-0.5 text-[11px]"
          >
            Copy Text
          </button>
          <a
            href={CV_CONFIG.verifiedUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              onNotify(
                'Curriculum Vitae',
                'Opening CV folder in Google Drive...'
              )
            }
            className="xp-btn cursor-pointer rounded-[2px] px-2.5 py-0.5 text-[11px] font-semibold no-underline"
          >
            {CV_CONFIG.downloadLabel}
          </a>
        </div>
      </div>

      {/* Notepad Monospace Document Body */}
      <div className="xp-scroll min-h-0 flex-1 overflow-auto bg-white p-4">
        <pre
          className={`font-xp-mono text-[12.5px] leading-relaxed text-[#111111] select-text ${
            wordWrap ? 'whitespace-pre-wrap break-words' : 'whitespace-pre'
          }`}
        >
          {documentText}
        </pre>
      </div>

      {/* Notepad Status Bar */}
      <div className="flex h-5 shrink-0 items-center justify-between border-t border-[#D4D0C8] bg-[#ECE9D8] px-3 text-[11px] text-[#595750]">
        <span>{CV_CONFIG.windowTitle}</span>
        <span>{wordWrap ? 'Word Wrap: On' : 'Word Wrap: Off'}</span>
      </div>
    </div>
  );
};

export interface RoleContribution {
  role: string;
  period?: string;
  items: string[];
}

export interface ProjectVisualAsset {
  src: string;
  caption: string;
  externalUrl?: string;
}

export interface ProjectDocumentationItem {
  title: string;
  description: string;
  visualAssets?: ProjectVisualAsset[];
}

export interface ProjectItem {
  number: number;
  title: string;
  category: string;
  projectOverview: string;
  myContributions: string[] | RoleContribution[];
  projectDocumentation?: ProjectDocumentationItem[];
  visualAssets?: ProjectVisualAsset[];
  keyValue?: string;
  keyValues?: string[];
  toolsUsed: string[];
}

export function isRoleContributions(
  contributions: string[] | RoleContribution[]
): contributions is RoleContribution[] {
  return (
    contributions.length > 0 &&
    typeof contributions[0] === 'object' &&
    contributions[0] !== null &&
    'role' in contributions[0]
  );
}

export const PROJECTS: ProjectItem[] = [
  {
    number: 1,
    title: 'Employee Attendance Management',
    category: 'EMPLOYEE ADMINISTRATION',
    projectOverview:
      'Managed the monthly attendance records of 113 employees as part of personnel administration, ensuring that attendance data was accurately recorded and systematically documented.',
    myContributions: [
      'Compiled monthly attendance records for 113 employees.',
      'Reviewed and cross-checked attendance data to ensure accuracy.',
      'Prepared attendance summaries for personnel administration purposes.',
    ],
    visualAssets: [
      {
        src: '/assets/projects/attendance-01.png',
        caption: 'Monthly Employee Attendance Recap (Microsoft Excel)',
      },
    ],
    keyValue:
      'Supported accurate record-keeping and systematic management of employee attendance data.',
    toolsUsed: ['Microsoft Excel'],
  },
  {
    number: 2,
    title: 'Business Correspondence & Documentation',
    category: 'OFFICE ADMINISTRATION',
    projectOverview:
      'Prepared and managed various correspondence and administrative documents to support formal communication, operational activities, and organizational management.',
    myContributions: [
      {
        role: 'Secretary | Digital Office Management Student Association',
        items: [
          'Handled organizational secretarial administration, including the preparation of official letters and internal documents.',
          'Prepared meeting minutes to document discussions, decisions, and follow-up actions.',
          'Maintained organizational records and supported administrative requirements for organizational activities.',
        ],
      },
      {
        role: 'General Affairs & Executive Secretariat Support | Internship',
        items: [
          'Assisted in preparing and managing administrative documents related to procurement activities.',
          'Provided administrative support to the executive secretariat, including document preparation and correspondence.',
          'Assisted in organizing and maintaining documents to support daily office operations.',
        ],
      },
    ],
    projectDocumentation: [
      {
        title: '01. Procurement Documents',
        description: 'Administrative documentation related to procurement activities.',
        visualAssets: [
          {
            src: '/assets/projects/p2-procurement-1.jpg',
            caption: '01. Procurement Documents — SPPM Tim SCI Danantara',
          },
        ],
      },
      {
        title: '02. Meeting Minutes',
        description: 'Records of meeting discussions, key decisions, and follow-up actions.',
        visualAssets: [
          {
            src: '/assets/projects/p2-notulensi-1.jpg',
            caption: 'Meeting Minutes – Notulen Rapat 1',
          },
        ],
      },
      {
        title: '03. Organizational Correspondence',
        description: 'Official letters and correspondence prepared for organizational purposes.',
        visualAssets: [
          {
            src: '/assets/projects/p2-correspondence-1.jpg',
            caption: '03. Organizational Correspondence — 015 Surat Izin Kegiatan SMKN 10',
          },
        ],
      },
    ],
    keyValue:
      'Supported effective formal communication and maintained organized administrative documentation.',
    toolsUsed: ['Microsoft Word', 'Microsoft Excel', 'Google Workspace'],
  },
  {
    number: 3,
    title: 'Incoming & Outgoing Mail Administration',
    category: 'DOCUMENT CONTROL & MANAGEMENT',
    projectOverview:
      'Developed an Excel-based recording system for incoming and outgoing correspondence to improve document management, tracking, and retrieval. The system served as a digital alternative to the previously used manual logbook system.',
    myContributions: [
      'Developed an Excel-based tracking format for incoming and outgoing correspondence.',
      'Transitioned manual correspondence records into a digital recording system.',
      'Organized correspondence data based on relevant information and categories.',
      'Maintained digital records to make document tracking and retrieval more accessible.',
    ],
    visualAssets: [
      {
        src: '/assets/projects/p3-mail-arsip.jpg',
        caption: 'Incoming & Outgoing Mail Administration — Digital Archive Log',
      },
    ],
    keyValue:
      'Improved document accessibility and traceability through a more systematic digital filing system.',
    toolsUsed: ['Microsoft Excel', 'Microsoft Office'],
  },
  {
    number: 4,
    title: 'HSE Data & Documentation Management',
    category: 'HEALTH, SAFETY & ENVIRONMENT',
    projectOverview:
      'Managed Health, Safety, and Environment (HSE) data and documentation to support administrative requirements and the recording of occupational health and safety activities within the company.',
    myContributions: [
      'Entered and updated occupational health and safety (OHS) administrative data.',
      'Maintained records of Job Safety Analysis (JSA) documentation.',
      'Assisted in ensuring the completeness and organization of HSE records.',
    ],
    visualAssets: [
      {
        src: '/assets/projects/p4-hse-jsa.jpg',
        caption: 'Job Safety Analysis (JSA) Documentation',
      },
      {
        src: '/assets/projects/p4-hse-doc.png',
        caption: 'QSHE Administrative Documentation',
      },
    ],
    keyValue:
      'Supported systematic record-keeping and organized documentation of workplace health and safety activities.',
    toolsUsed: ['Microsoft Excel', 'Microsoft Office'],
  },
  {
    number: 5,
    title: 'CRM Chatbot Development',
    category: 'AI & DIGITAL SOLUTIONS',
    projectOverview:
      'Conducted research and developed an AI-powered chatbot prototype to support customer service operations within the company. The project was designed as an alternative to WhatsApp Business Quick Replies, which relied on employee availability and response time.',
    myContributions: [
      'Researched customer service requirements and potential chatbot applications.',
      'Identified customer information needs and frequently asked questions.',
      'Designed chatbot conversation flows and automated responses.',
      'Developed an AI-powered chatbot prototype as a supporting solution for customer service operations.',
    ],
    visualAssets: [
      {
        src: '/assets/projects/crm_chatbot-01.png',
        caption: 'Kommo AI Agent Persona & Service Configuration',
      },
      {
        src: '/assets/projects/crm_chatbot-02.png',
        caption: 'Kommo Bot Automated Conversation Flow',
      },
      {
        src: '/assets/projects/crm_chatbot-03.jpg',
        caption: 'Kommo TestBot Customer Chat Prototype',
      },
    ],
    keyValue:
      'Explored customer service automation as an alternative approach to improving communication efficiency and response processes.',
    toolsUsed: ['AI Tools', 'Kommo WhatsApp API'],
  },
  {
    number: 6,
    title: 'Business Operations & Sales Dashboard',
    category: 'BUSINESS OPERATIONS & DIGITALIZATION',
    projectOverview:
      'Developed an integrated dashboard to help an MSME manage and monitor its business activities, including purchases, sales, inventory, and financial transactions. The dashboard was designed to address the challenges of transaction records previously maintained manually through personal WhatsApp conversations.',
    myContributions: [
      "Identified the business's transaction recording and monitoring requirements.",
      'Designed the dashboard structure based on operational needs.',
      'Developed the dashboard using an AI-assisted development approach (vibe coding).',
      'Entered and managed purchase, sales, inventory, and financial transaction data.',
      'Organized business data into a centralized dashboard with visual representations.',
    ],
    visualAssets: [
      {
        src: '/assets/projects/p6-dashboard-1.png',
        caption: 'Business Operations & Sales Dashboard — View 1',
      },
      {
        src: '/assets/projects/p6-dashboard-2.png',
        caption: 'Business Operations & Sales Dashboard — View 2',
      },
      {
        src: '/assets/projects/p6-dashboard-3.png',
        caption: 'Business Operations & Sales Dashboard — View 3',
      },
    ],
    keyValue:
      'Enabled centralized transaction recording and provided a clearer overview of business activities through data visualization.',
    toolsUsed: [
      'Spreadsheet / Database',
      'Google AI Studio',
      'Google Antigravity',
      'Supabase',
      'GitHub',
    ],
  },
  {
    number: 7,
    title: 'Task & Schedule Management',
    category: 'TASK PLANNING & PROGRESS MONITORING',
    projectOverview:
      'Developed a personal task and schedule management system using Trello to organize work priorities, establish timelines, and monitor task completion. The system applies the Kanban Board method, categorizing activities into different stages: Backlog, To Do, Doing, and Done.',
    myContributions: [
      'Organized task lists based on priorities and work requirements.',
      'Created timelines and assigned deadlines to establish a structured workflow.',
      'Categorized tasks according to their progress using the Kanban Board system.',
      'Monitored task completion to ensure activities remained on schedule.',
      'Managed checklists and task details to keep track of each stage of completion.',
    ],
    visualAssets: [
      {
        src: '/assets/projects/p7-trello-1.png',
        caption: 'Task & Schedule Management — Trello Kanban Board',
      },
    ],
    keyValue:
      'Strengthened task planning, time management, prioritization, and progress monitoring through a structured task management system.',
    toolsUsed: ['Trello'],
  },
  {
    number: 8,
    title: 'Public Relations & Media Management',
    category: 'PUBLIC RELATIONS & COMMUNICATION',
    projectOverview:
      "Participated in various organizational and community activities involving public relations, communication coordination, and social media management. These experiences include coordinating the Public Relations team for Universitas Airlangga's Faculty of Vocational Studies freshman orientation program and managing social media content for the Belajar Bersama Komunitas (BBK) community program.",
    myContributions: [
      {
        role: 'Faculty of Vocational Studies Freshman Orientation (PKKMB) 2023 | Universitas Airlangga',
        items: [
          'Coordinated the Public Relations team for a freshman orientation program welcoming approximately 2,100 new students from 19 study programs.',
          'Managed communication and coordination with speakers, committee members, and external parties.',
          'Supported technical readiness and smooth communication throughout the event.',
          'Ensured that event-related information and communication needs were properly delivered.',
        ],
      },
      {
        role: 'Belajar Bersama Komunitas (BBK)',
        items: [
          "Managed the community's TikTok account for activity documentation and publication.",
          'Prepared and managed video content to document community activities.',
          'Performed basic video editing to make content more engaging and informative.',
        ],
      },
    ],
    visualAssets: [
      {
        src: '/assets/projects/p8-pr-humas.jpg',
        caption: 'PKKMB 2023 Public Relations Coordination',
      },
      {
        src: '/assets/projects/p8-pr-ig.jpg',
        caption: 'Social Media & Publication Documentation',
        externalUrl: 'https://www.instagram.com/reel/DUVYyW2jUib/',
      },
      {
        src: '/assets/projects/p8-pr-temurej.jpg',
        caption: 'Belajar Bersama Komunitas (BBK) Activity Documentation',
        externalUrl: 'https://www.tiktok.com/@bbk7temurejo.unair',
      },
    ],
    keyValue:
      'Developed communication, team coordination, external relations, and social media management skills to support event publication and documentation.',
    toolsUsed: ['TikTok', 'CapCut'],
  },
  {
    number: 9,
    title: 'Event Support & Coordination',
    category: 'EVENT OPERATIONS, PARTNERSHIP & COORDINATION',
    projectOverview:
      'Participated in various events through administrative support, partnership management, event concept development, and operational coordination. These experiences include student organization events, freshman orientation programs, and an international conference conducted virtually.',
    myContributions: [
      {
        role: 'Dekan Cup Vokasi 2023 | Sponsorship Team',
        period: 'August – October 2023',
        items: [
          'Prepared sponsorship proposals and partnership materials to support event funding.',
          'Identified and mapped potential corporate partners based on event requirements.',
          'Communicated with prospective sponsors and negotiated partnership and branding packages.',
        ],
      },
      {
        role: 'Metaverse 1.0 | Event Management Committee',
        period: 'August – December 2023',
        items: [
          'Developed a digital-themed event concept for the Digital Office Management freshman welcoming program.',
          'Prepared the operational rundown to structure the event flow and activities.',
          'Designed virtual and digital interaction flows to encourage participant engagement and create an interactive orientation experience.',
        ],
      },
      {
        role: 'International Conference 2024 | Event Management Committee',
        period: 'November 2024',
        items: [
          'Supported technical preparation and operational arrangements for an international conference conducted through Zoom Meeting and Webinar.',
          'Prepared and monitored the session timeline to help ensure smooth event execution.',
          'Managed virtual welcoming and breakout room arrangements for international speakers and conference delegates.',
          'Supported communication and coordination throughout the event.',
        ],
      },
    ],
    keyValues: [
      'Event Planning & Concept Development',
      'Sponsorship & Partnership Management',
      'Operational Planning & Coordination',
      'Timeline & Rundown Management',
      'Virtual Event Support',
      'Communication & Stakeholder Engagement',
    ],
    toolsUsed: [
      'Microsoft Office (Word, Excel, PowerPoint)',
      'Zoom Meeting & Webinar',
    ],
  },
];

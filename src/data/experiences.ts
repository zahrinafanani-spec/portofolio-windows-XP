export interface SupportingCertificateConfig {
  title: string;
  /**
   * Set this to the uploaded certificate image path (e.g. '/assets/certificates/pt-sucofindo-certificate.jpg')
   * once the certificate image is provided. Keep null until supplied.
   */
  imageUrl: string | null;
  expectedPath: string;
  downloadFileName: string;
}

export interface ExperienceEntry {
  id: 'umkm' | 'pt-sucofindo' | 'unair-secretariat' | 'shopee';
  position: string;
  organization: string;
  period: string;
  responsibilities: readonly string[];
  linkedProjectNumber?: number;
  supportingCertificate?: SupportingCertificateConfig;
}

export const EXPERIENCES: readonly ExperienceEntry[] = [
  {
    id: 'umkm',
    position: 'Freelance Sales Administrator',
    organization: 'Small Business (UMKM), Surabaya',
    period: 'Sep 2026 - Oct 2026',
    responsibilities: [
      'Developed a web-based dashboard to track sales, purchasing, inventory, and financial transactions for the business.',
      'Designed data-entry and monitoring workflows to support daily sales administration.',
      'Entered, updated, and managed sales data accurately and systematically.',
      'Prepared, reviewed, and archived sales administration documents, including purchase orders and invoices.',
    ],
    linkedProjectNumber: 6,
  },
  {
    id: 'pt-sucofindo',
    position: 'Business Support Intern',
    organization: 'PT Sucofindo, Surabaya',
    period: 'Aug 2025 - Dec 2025',
    responsibilities: [
      'Compiled daily and monthly attendance records for 113 employees to support personnel administration and attendance monitoring.',
      'Processed employee medical reimbursement claims and assisted with administrative data entry for the General Affairs function.',
      'Entered Job Safety Analysis (JSA) data and safety parameters, and helped prepare OHS documents, including induction materials and inspection reports.',
      'Developed presentation materials for weekly safety talks to support workplace safety communication.',
      'Logged incoming and outgoing correspondence and prepared documents for management signature.',
      'Supported the preparation of executive meeting minutes and the company profile draft, and contributed to developing a company chatbot prototype.',
    ],
    supportingCertificate: {
      title: 'Internship Certificate — PT Sucofindo',
      imageUrl: '/assets/aistudio/seritifikat_suco_25752ae9.JPG',
      expectedPath: '/assets/aistudio/seritifikat_suco_25752ae9.JPG',
      downloadFileName: 'PT_Sucofindo_Internship_Certificate.jpg',
    },
  },
  {
    id: 'unair-secretariat',
    position: 'Administrative Intern',
    organization: 'Universitas Airlangga Secretariat, Surabaya',
    period: 'May 2025 - Dec 2025',
    responsibilities: [
      'Recorded, managed, and distributed incoming and outgoing correspondence for internal university communication and external organizations.',
      'Organized official letters and administrative documents to ensure systematic filing and easy retrieval.',
      'Supported operational coordination and on-site execution of various official university events.',
    ],
    supportingCertificate: {
      title: 'Internship Certificate — Universitas Airlangga Secretariat',
      imageUrl: '/assets/aistudio/sertifikat_Admins_a53e8377.JPG',
      expectedPath: '/assets/aistudio/sertifikat_Admins_a53e8377.JPG',
      downloadFileName: 'UNAIR_Secretariat_Internship_Certificate.jpg',
    },
  },
  {
    id: 'shopee',
    position: 'Online Store Owner',
    organization: 'Shopee',
    period: 'Jul 2022 - Apr 2024',
    responsibilities: [
      'Managed day-to-day online store operations, including stock monitoring, product information updates, order processing, and shipping coordination.',
      'Handled customer inquiries and tracked transactions through to order completion.',
    ],
  },
] as const;

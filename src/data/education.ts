export interface UniversityHighlightPhoto {
  src: string;
  alt: string;
}

export const EDUCATION = {
  degree: 'D4 Manajemen Perkantoran Digital',
  institution: 'Fakultas Vokasi, Universitas Airlangga',
  gpa: '3.64/4.00',
  period: '2022–2026',
  academicJourneyParagraphs: [
    "I graduated with an Applied Bachelor's Degree in Digital Office Management from the Faculty of Vocational Studies, Universitas Airlangga. Throughout my university years, I focused not only on academic learning but also on gaining valuable experiences through various activities beyond the classroom.",
    'The learning process in my study program combined theoretical knowledge with hands-on practice. I explored various aspects of business and organizational management, including human resource management, business management, digital marketing, finance, risk management, and digital technology for modern office operations. This approach encouraged me not only to understand concepts but also to apply them in practical situations.',
    'Beyond academics, I actively participated in student organizations, committees, international conferences, and community service programs. These experiences allowed me to connect with people from different backgrounds and environments. Along the way, I developed my communication, teamwork, networking, and problem-solving skills while learning to share ideas, take responsibility, and adapt to new situations.',
    'Internship opportunities also gave me valuable exposure to professional environments, allowing me to connect what I had learned in university with real workplace practices. My interest in technological development further encouraged me to explore digital solutions through academic research and the development of a chatbot prototype.',
    'For me, university was not only about gaining academic knowledge but also about discovering new interests, developing capabilities, and learning through experience. These experiences shaped my interest in business management, administration, and digital innovation. I believe that a willingness to keep learning, adapt, and explore new possibilities is an important foundation for professional growth.',
  ],
  universityHighlights: [
    {
      src: '/assets/education/university-highlight-01.jpg',
      alt: 'University Highlight 1',
    },
    {
      src: '/assets/education/university-highlight-02.jpg',
      alt: 'University Highlight 2',
    },
    {
      src: '/assets/education/university-highlight-03.jpg',
      alt: 'University Highlight 3',
    },
    {
      src: '/assets/education/university-highlight-04.jpg',
      alt: 'University Highlight 4',
    },
    {
      src: '/assets/education/university-highlight-05.jpg',
      alt: 'University Highlight 5',
    },
    {
      src: '/assets/education/university-highlight-06.jpg',
      alt: 'University Highlight 6',
    },
    {
      src: '/assets/education/university-highlight-07.jpg',
      alt: 'University Highlight 7',
    },
    {
      src: '/assets/education/university-highlight-08.jpg',
      alt: 'University Highlight 8',
    },
    {
      src: '/assets/education/university-highlight-09.jpg',
      alt: 'University Highlight 9',
    },
    {
      src: '/assets/education/university-highlight-10.jpg',
      alt: 'University Highlight 10',
    },
    {
      src: '/assets/aistudio/IMG_20261203_082249_d31d1fcd.jpg',
      alt: 'University Highlight 11',
    },
  ] as readonly UniversityHighlightPhoto[],
} as const;


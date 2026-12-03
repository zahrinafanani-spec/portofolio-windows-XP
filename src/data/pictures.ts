export type PictureCategory = 'all';

export interface PictureEntry {
  id: string;
  src: string;
  title: string;
}

export const PICTURE_FOLDERS: {
  id: PictureCategory;
  label: string;
  pathSegment: string;
}[] = [{ id: 'all', label: 'All Pictures', pathSegment: '' }];

export const MY_PICTURES: readonly PictureEntry[] = [
  {
    id: 'pic-01',
    src: '/assets/education/university-highlight-01.jpg',
    title: 'University Highlight 1',
  },
  {
    id: 'pic-02',
    src: '/assets/education/university-highlight-02.jpg',
    title: 'University Highlight 2',
  },
  {
    id: 'pic-03',
    src: '/assets/education/university-highlight-03.jpg',
    title: 'University Highlight 3',
  },
  {
    id: 'pic-04',
    src: '/assets/education/university-highlight-04.jpg',
    title: 'University Highlight 4',
  },
  {
    id: 'pic-05',
    src: '/assets/education/university-highlight-05.jpg',
    title: 'University Highlight 5',
  },
  {
    id: 'pic-06',
    src: '/assets/education/university-highlight-06.jpg',
    title: 'University Highlight 6',
  },
  {
    id: 'pic-07',
    src: '/assets/education/university-highlight-07.jpg',
    title: 'University Highlight 7',
  },
  {
    id: 'pic-08',
    src: '/assets/education/university-highlight-08.jpg',
    title: 'University Highlight 8',
  },
  {
    id: 'pic-09',
    src: '/assets/education/university-highlight-09.jpg',
    title: 'University Highlight 9',
  },
  {
    id: 'pic-10',
    src: '/assets/education/university-highlight-10.jpg',
    title: 'University Highlight 10',
  },
  {
    id: 'pic-11',
    src: '/assets/aistudio/IMG_20261203_082249_d31d1fcd.jpg',
    title: 'University Highlight 11',
  },
] as const;

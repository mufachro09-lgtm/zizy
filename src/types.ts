export interface Task {
  id: string;
  description: string;
  duration?: string;
}

export interface CaseStudy {
  title: string;
  background: string;
  dip: string;
  turningPoint: string;
  scale: string;
  lesson: string;
  task?: string;
}

export interface Chapter {
  id: string;
  title: string;
  subtitle?: string;
  content: string;
  tasks?: Task[];
  caseStudies?: CaseStudy[];
  visuals?: {
    type: 'chart' | 'table' | 'image';
    data?: any;
    description?: string;
  }[];
}

export interface EbookData {
  title: string;
  author: string;
  version: string;
  chapters: Chapter[];
}

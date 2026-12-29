export type TopicCategory = 'Health Insurance' | 'Term Insurance' | 'Claims';

export interface TopicTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface TopicSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: TopicTable;
  callout?: {
    title: string;
    body: string;
  };
}

export interface TopicFaq {
  question: string;
  answer: string;
}

export interface TopicPageContent {
  slug: string;
  category: TopicCategory;
  navKey: 'health' | 'term' | 'claims';
  bookingCategory?: 'Health' | 'Term' | 'SIP';
  eyebrow: string;
  title: string;
  subtitle: string;
  readTime: string;
  updatedAt: string;
  calculatorType?: 'health' | 'term';
  keyTakeaways: string[];
  sections: TopicSection[];
  faqs: TopicFaq[];
  relatedSlugs: string[];
}

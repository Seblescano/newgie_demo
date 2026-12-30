export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  highlights: string[];
  icon: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
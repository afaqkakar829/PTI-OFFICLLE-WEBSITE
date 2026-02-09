
export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  imageUrl: string;
}

export interface ManifestoPoint {
  title: string;
  description: string;
  icon: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export enum Section {
  HOME = 'home',
  NEWS = 'news',
  MANIFESTO = 'manifesto',
  MEMBERSHIP = 'membership',
}

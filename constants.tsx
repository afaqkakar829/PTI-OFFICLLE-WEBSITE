
import React from 'react';
import { Shield, Users, BookOpen, Globe, Heart, Zap } from 'lucide-react';
import { ManifestoPoint, NewsItem } from './types';

export const MANIFESTO_POINTS: ManifestoPoint[] = [
  {
    title: "Justice For All",
    description: "Ensuring an independent judiciary and rule of law where no one is above the law.",
    icon: "Shield"
  },
  {
    title: "Social Welfare",
    description: "Implementing the Sehat Card and Ehsaas program to support the underprivileged.",
    icon: "Heart"
  },
  {
    title: "Economic Sovereignty",
    description: "Breaking the chains of debt and building a self-reliant, export-oriented economy.",
    icon: "Globe"
  },
  {
    title: "Education & Youth",
    description: "Empowering the youth through skill development and a unified national curriculum.",
    icon: "BookOpen"
  }
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: "1",
    title: "Chairman PTI's Message from Jail",
    excerpt: "The struggle for Haqeeqi Azadi continues despite all challenges. We stand for the mandate of the people.",
    date: "Oct 24, 2023",
    category: "Politics",
    imageUrl: "https://picsum.photos/800/600?random=1"
  },
  {
    id: "2",
    title: "Economic Roadmap 2024 Released",
    excerpt: "PTI experts outline a detailed plan to curb inflation and boost industrial growth through structural reforms.",
    date: "Oct 22, 2023",
    category: "Economy",
    imageUrl: "https://picsum.photos/800/600?random=2"
  },
  {
    id: "3",
    title: "Membership Drive Reaches New Milestones",
    excerpt: "Over 5 million new members registered across Pakistan in the last quarter as the party expands its grassroots reach.",
    date: "Oct 20, 2023",
    category: "Organization",
    imageUrl: "https://picsum.photos/800/600?random=3"
  }
];

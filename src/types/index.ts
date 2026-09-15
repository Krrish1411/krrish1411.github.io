export interface AppProject {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: 'productivity' | 'finance' | 'security';
  liveUrl: string;
  previewUrl: string;
  themeColor: string;
  badge: string;
  iconUrl?: string;
  features: string[];
  techStack: string[];
}

export interface MacroTopic {
  id: string;
  title: string;
  badge: string;
  region: 'india' | 'global';
  institution: string;
  summary: string;
  metrics: { label: string; value: string; context: string }[];
  keyInsights: string[];
}

export interface SocialLink {
  name: string;
  handle: string;
  url: string;
  icon: string;
  category: 'professional' | 'messaging' | 'social';
}

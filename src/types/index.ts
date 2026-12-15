export type ThemePreset = 'editorial' | 'linear' | 'journal' | 'tech';
export type ColorMode = 'light' | 'dark';
export type ViewMode = 'story' | 'cv';
export type StickyTone = 'yellow' | 'mint' | 'sky' | 'rose';

export interface AppProject {
  id: string;
  name: string;
  tagline: string;
  problemSolved: string;
  description: string;
  category: 'office' | 'productivity' | 'finance' | 'security';
  liveUrl: string;
  previewUrl: string;
  repoUrl: string;
  themeColor: string;
  stickyTone: StickyTone;
  categoryLabel: string;
  iconUrl?: string;
  highlights: string[];
  techStack: string[];
}

export interface CaMilestone {
  id: string;
  stage: string;
  period: string;
  status: string;
  institution: string;
  humanNote: string;
  summary: string;
  details: string[];
}

export interface ArticleshipFirm {
  id: string;
  firm: string;
  alias?: string;
  role: string;
  period: string;
  duration: string;
  location: string;
  summary: string;
  bullets: string[];
  tools: string;
}

export interface ArticleshipHighlight {
  area: string;
  firmTag: string;
  summary: string;
  tools: string;
  tone: StickyTone;
}

export interface CertificationItem {
  name: string;
  category: string;
}

export interface SkillItem {
  name: string;
  category: 'tax' | 'audit' | 'finance' | 'code';
  categoryLabel: string;
  focus: string;
  tools: string;
}

export interface QuickQuestion {
  id: string;
  prompt: string;
  answer: string;
  tag: string;
  tone: StickyTone;
}

export interface PersonalSnapshotItem {
  label: string;
  title: string;
  detail: string;
  tone: StickyTone;
}

export interface DeskKitGroup {
  category: string;
  items: { name: string; role: string }[];
}

export interface StravaRunItem {
  id: string;
  embedId: string;
  token: string;
  shortLabel: string;
  distanceLabel: string;
  dateLabel: string;
  note: string;
  highlightTag: string;
}

export interface RunningMilestone {
  id: string;
  distance: string;
  label: string;
  status: 'done' | 'next' | 'upcoming';
  note: string;
}

export interface NgoRole {
  title: string;
  focus: string;
  commitment: string;
  tone: StickyTone;
}

export interface BookPick {
  title: string;
  author: string;
  status?: string;
  takeaway: string;
}

export interface HobbyItem {
  title: string;
  note: string;
  tone: StickyTone;
  tilt: string;
}

export interface SocialLink {
  name: string;
  handle: string;
  url: string;
  icon: string;
  category: 'professional' | 'messaging' | 'social';
}

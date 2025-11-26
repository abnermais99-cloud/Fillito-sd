import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: LucideIcon;
  details: string[];
}

export interface StatItem {
  value: string;
  label: string;
  suffix?: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: LucideIcon;
}
export interface GoldPrice {
  price: number;
  currency: string;
  change: number;
  changePercent: number;
  open: number;
  high52w: number;
  low52w: number;
  change12m: number;
  timestamp: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface CertItem {
  code: string;
  name: string;
  year: string;
  description: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  text: string;
}

export interface TeamMember {
  role: string;
  name: string;
  bio: string;
}

export interface OperationFront {
  state: string;
  stateCode: string;
  name: string;
  type: string;
  capacity: string;
}

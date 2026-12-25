import type { LucideIcon } from 'lucide-react';
import {
  Sparkles,
  Search,
  ScrollText,
  Users,
  HeartHandshake,
  Heart,
  Landmark,
  BarChart3,
  FileSpreadsheet,
  Wand2,
  MessageSquare,
  MessagesSquare,
  LayoutTemplate,
  Languages,
  CalendarDays,
  CalendarCheck,
  BadgeCheck,
  Music,
  GraduationCap,
  Baby,
  Globe,
  ShieldCheck,
  Smartphone,
  LayoutDashboard,
  PanelLeft,
  Accessibility,
  Combine,
  Upload,
  Bookmark,
  PieChart,
  Wrench,
} from 'lucide-react';
import { featureAnchor } from '../lib/anchors';

export interface TickerItem {
  label: string;
  /** Route + hash of the section or card that describes this feature. */
  to: string;
  icon: LucideIcon;
}

/** Link to a feature card on /features by its exact title in src/data/features.ts. */
const card = (title: string) => `/features#${featureAnchor(title)}`;

/**
 * Items in the scrolling feature banner at the top of every page.
 * Each one links to the place on the site that describes it: a home page
 * section, a category on /features, or a single feature card on /features.
 * Add, remove or reorder freely — the banner speed adjusts to the length.
 */
export const tickerItems: TickerItem[] = [
  { label: 'Genius Assistant', to: '/#genius-assistant', icon: Sparkles },
  { label: 'AI Search', to: '/#ai-search', icon: Search },
  { label: 'Pastor’s Corner', to: '/#pastors-corner', icon: ScrollText },
  { label: 'Member & Family Management', to: '/features#people', icon: Users },
  {
    label: 'Weekly Care List for Pastors',
    to: card('Weekly Care List for Pastors'),
    icon: HeartHandshake,
  },
  { label: 'Giving & Generosity', to: '/features#giving', icon: Heart },
  { label: 'Accounting, Payroll & Finance', to: '/features#accounting', icon: Landmark },
  { label: 'Report Builder', to: card('Report Builder'), icon: BarChart3 },
  { label: 'QuickBooks Export', to: card('QuickBooks Export'), icon: FileSpreadsheet },
  { label: 'Advanced AI', to: '/#advanced-ai', icon: Wand2 },
  { label: 'Communication & Engagement', to: '/features#communication', icon: MessageSquare },
  {
    label: 'Two-Way Texting',
    to: card('Two-Way Texting on Your Own Number'),
    icon: MessagesSquare,
  },
  {
    label: 'Drag-and-Drop Email Designer',
    to: card('Drag-and-Drop Email Designer'),
    icon: LayoutTemplate,
  },
  { label: 'AI Drafting & Translation', to: card('AI Drafting & Translation'), icon: Languages },
  { label: 'Events, Worship & Scheduling', to: '/features#events', icon: CalendarDays },
  {
    label: 'Volunteer Auto-Scheduling',
    to: card('Volunteer Auto-Scheduling'),
    icon: CalendarCheck,
  },
  { label: 'Background-Check Tracking', to: card('Background-Check Tracking'), icon: BadgeCheck },
  {
    label: 'Chord Charts & CCLI Reports',
    to: card('Chord Charts & CCLI Usage Report'),
    icon: Music,
  },
  { label: 'Sunday School, Kids & Prayer', to: '/features#ministries', icon: GraduationCap },
  { label: 'Kids Check-In', to: card('Kids Check-In (Code & Barcode)'), icon: Baby },
  { label: 'Outreach & Missions', to: card('Outreach & Missions'), icon: Globe },
  { label: 'Portals, Mobile & Security', to: '/features#access', icon: ShieldCheck },
  { label: 'Android App on Google Play', to: card('Android App on Google Play'), icon: Smartphone },
  {
    label: 'A Home Screen for Each Role',
    to: card('A Home Screen for Each Role'),
    icon: LayoutDashboard,
  },
  { label: 'Customize Your Menu', to: card('Customize Your Menu'), icon: PanelLeft },
  {
    label: 'Larger Text & Easier Reading',
    to: card('Larger Text & Easier Reading'),
    icon: Accessibility,
  },
  { label: 'Find & Merge Duplicates', to: card('Find & Merge Duplicate Members'), icon: Combine },
  { label: 'Self-Service Data Import', to: card('Self-Service Data Import'), icon: Upload },
  { label: 'Saved Questions', to: card('Saved Questions'), icon: Bookmark },
  { label: 'Reports, Analytics & Help', to: '/features#help', icon: PieChart },
  { label: 'Custom Features for Your Church', to: '/#your-needs', icon: Wrench },
];

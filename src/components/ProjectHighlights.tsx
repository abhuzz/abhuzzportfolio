import {
  Activity,
  Building2,
  CalendarDays,
  Camera,
  CheckCircle2,
  ClipboardList,
  Cpu,
  Fingerprint,
  HeartPulse,
  Layers,
  Lock,
  MapPin,
  MessageSquare,
  Package,
  Palette,
  Pill,
  Plug,
  Radio,
  Ruler,
  ShieldCheck,
  Split,
  Target,
  WifiOff,
  Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import GlassCard from './GlassCard';
import type { Highlight, HighlightIcon } from '../content/projects';

const ICONS: Record<HighlightIcon, LucideIcon> = {
  layers: Layers,
  shield: ShieldCheck,
  building: Building2,
  split: Split,
  palette: Palette,
  radio: Radio,
  activity: Activity,
  plug: Plug,
  fingerprint: Fingerprint,
  zap: Zap,
  package: Package,
  heart: HeartPulse,
  calendar: CalendarDays,
  mapPin: MapPin,
  wifiOff: WifiOff,
  pill: Pill,
  message: MessageSquare,
  clipboard: ClipboardList,
  lock: Lock,
  camera: Camera,
  ruler: Ruler,
  cpu: Cpu,
  checkCircle: CheckCircle2,
  target: Target,
};

// A grid of short "what I built" points, each with an icon.
const ProjectHighlights = ({ highlights }: { highlights: Highlight[] }) => (
  <ul className="highlight-grid">
    {highlights.map(({ icon, title, text }) => {
      const Icon = ICONS[icon];
      return (
        <li key={title}>
          <GlassCard hover className="highlight-card">
            <span className="highlight-icon" aria-hidden="true">
              <Icon size={22} />
            </span>
            <h3 className="highlight-title">{title}</h3>
            <p className="highlight-text">{text}</p>
          </GlassCard>
        </li>
      );
    })}
  </ul>
);

export default ProjectHighlights;

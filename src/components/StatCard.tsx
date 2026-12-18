import type { LucideIcon } from 'lucide-react';

const StatCard = ({ icon: Icon, number, label }: { icon: LucideIcon; number: string; label: string }) => (
  <div className="stat-card">
    <Icon className="stat-icon" size={32} />
    <div className="stat-number">{number}</div>
    <div className="stat-label">{label}</div>
  </div>
);

export default StatCard;

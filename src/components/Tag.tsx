import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

const Tag = ({ children, icon: Icon }: { children: ReactNode; icon?: LucideIcon }) => (
  <span className="tag">
    {Icon && <Icon size={14} />}
    {children}
  </span>
);

export default Tag;

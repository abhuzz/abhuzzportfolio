import type { ProjectStatus } from '../content/projects';
import { toSlug } from '../hooks/useFilterParam';

const ProjectStatusBadge = ({ status }: { status: ProjectStatus }) => (
  <span className={`status-badge status-${toSlug(status)}`}>{status}</span>
);

export default ProjectStatusBadge;

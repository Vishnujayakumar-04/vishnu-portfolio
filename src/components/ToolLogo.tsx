import type { SimpleIcon } from 'simple-icons';

interface ToolLogoProps {
  icon: SimpleIcon;
  className?: string;
}

/** A tool's logo from Simple Icons (CC0), drawn in the current text colour. */
const ToolLogo = ({ icon, className = 'size-4' }: ToolLogoProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d={icon.path} />
  </svg>
);

export default ToolLogo;

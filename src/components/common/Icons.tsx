interface IconProps {
  size?: number;
  className?: string;
}

export function HomeIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" className={className}>
      <path d="M8 1L1 7v7a1 1 0 001 1h4v-5h4v5h4a1 1 0 001-1V7L8 1z" />
    </svg>
  );
}

export function InboxIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" className={className}>
      <path d="M2 2h12v8H9l-1 2H8l-1-2H2V2zm0 10h12v2H2v-2z" />
    </svg>
  );
}

export function IssuesIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" className={className}>
      <circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="8" cy="8" r="2" />
    </svg>
  );
}

export function ProjectsIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" className={className}>
      <rect x="2" y="2" width="5" height="5" rx="1" />
      <rect x="9" y="2" width="5" height="5" rx="1" />
      <rect x="2" y="9" width="5" height="5" rx="1" />
      <rect x="9" y="9" width="5" height="5" rx="1" />
    </svg>
  );
}

export function ViewsIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" className={className}>
      <path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function SettingsIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" className={className}>
      <path d="M8 10a2 2 0 100-4 2 2 0 000 4z" />
      <path fillRule="evenodd" d="M6.5 1a1 1 0 00-1 1v.5a5.5 5.5 0 00-1.62.67l-.35-.36a1 1 0 00-1.42 0l-.7.71a1 1 0 000 1.41l.35.36A5.5 5.5 0 001.1 7H.5a1 1 0 00-1 1v1a1 1 0 001 1h.6a5.5 5.5 0 00.67 1.62l-.36.35a1 1 0 000 1.42l.71.7a1 1 0 001.41 0l.36-.35a5.5 5.5 0 001.61.66v.6a1 1 0 001 1h1a1 1 0 001-1v-.6a5.5 5.5 0 001.62-.67l.35.36a1 1 0 001.42 0l.7-.71a1 1 0 000-1.41l-.35-.36a5.5 5.5 0 00.66-1.61h.6a1 1 0 001-1V8a1 1 0 00-1-1h-.6a5.5 5.5 0 00-.67-1.62l.36-.35a1 1 0 000-1.42l-.71-.7a1 1 0 00-1.41 0l-.36.35A5.5 5.5 0 009.5 2.6V2a1 1 0 00-1-1h-2zm1.5 4a3 3 0 100 6 3 3 0 000-6z" clipRule="evenodd" />
    </svg>
  );
}

export function TeamIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" className={className}>
      <circle cx="5" cy="5" r="2.5" />
      <circle cx="11" cy="5" r="2.5" />
      <path d="M1 14c0-2.5 2-4 4-4s4 1.5 4 4M7 14c0-2.5 2-4 4-4s4 1.5 4 4" />
    </svg>
  );
}

export function SearchIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
      <circle cx="7" cy="7" r="4.5" />
      <path d="M10.5 10.5L14 14" strokeLinecap="round" />
    </svg>
  );
}

export function PlusIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
      <path d="M8 3v10M3 8h10" strokeLinecap="round" />
    </svg>
  );
}

export function ChevronRightIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
      <path d="M6 3l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SidebarLeftIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" className={className}>
      <rect x="1" y="2" width="14" height="12" rx="1" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5 2v12" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function SidebarRightIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" className={className}>
      <rect x="1" y="2" width="14" height="12" rx="1" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M11 2v12" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function FolderIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" className={className}>
      <path d="M1.5 3A1.5 1.5 0 013 1.5h3.379a1.5 1.5 0 011.06.44l.622.62H13a1.5 1.5 0 011.5 1.5v8A1.5 1.5 0 0113 13.5H3A1.5 1.5 0 011.5 12V3z" />
    </svg>
  );
}

export function DocumentIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
      <path d="M3 2.5A1.5 1.5 0 014.5 1h5l3.5 3.5V13.5A1.5 1.5 0 0111.5 15h-7A1.5 1.5 0 013 13.5V2.5z" />
      <path d="M9 1v4h4" />
    </svg>
  );
}

export function BellIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" className={className}>
      <path d="M8 1a5 5 0 00-5 5v3l-1 2v1h12v-1l-1-2V6a5 5 0 00-5-5zM6 14a2 2 0 004 0H6z" />
    </svg>
  );
}

export function CloseIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
      <path d="M4 4l8 8M12 4l-8 8" strokeLinecap="round" />
    </svg>
  );
}

export function SunIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" className={className}>
      <circle cx="8" cy="8" r="3" />
      <path d="M8 1v2M8 13v2M1 8h2M13 8h2M3.05 3.05l1.41 1.41M11.54 11.54l1.41 1.41M3.05 12.95l1.41-1.41M11.54 4.46l1.41-1.41" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function MoonIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" className={className}>
      <path d="M8 1a7 7 0 106.32 9.68A5 5 0 016.32 2.68 7 7 0 008 1z" />
    </svg>
  );
}

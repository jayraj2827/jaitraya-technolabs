export interface TechLogoItem {
  id: string;
  name: string;
  offsetClass?: string;
}

const TECH_LOGOS: TechLogoItem[] = [
  { id: 'flutter', name: 'Flutter', offsetClass: 'stack-node-up' },
  { id: 'react', name: 'React', offsetClass: 'stack-node-down' },
  { id: 'android', name: 'Android', offsetClass: 'stack-node-up' },
  { id: 'apple', name: 'iOS', offsetClass: 'stack-node-mid' },
  { id: 'typescript', name: 'TypeScript', offsetClass: 'stack-node-mid' },
  { id: 'python', name: 'Python', offsetClass: 'stack-node-up' },
  { id: 'nodejs', name: 'Node.js', offsetClass: 'stack-node-down' },
  { id: 'mongodb', name: 'MongoDB', offsetClass: 'stack-node-mid' },
  { id: 'postgresql', name: 'PostgreSQL', offsetClass: 'stack-node-down' },
  { id: 'mysql', name: 'MySQL', offsetClass: 'stack-node-up' },
  { id: 'docker', name: 'Docker', offsetClass: 'stack-node-mid' },
  { id: 'aws', name: 'AWS', offsetClass: 'stack-node-down' }
];

function TechBrandMark({ id }: { id: string }) {
  switch (id) {
    case 'flutter':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path d="M27.6 5L9.2 23.4L14.9 29.1L39 5H27.6Z" fill="#47C5FB" />
          <path d="M27.6 21.8L17.8 31.6L23.5 37.3L39 21.8H27.6Z" fill="#47C5FB" />
          <path d="M23.5 37.3L27.9 41.7H39.1L29.1 31.7L23.5 37.3Z" fill="#00569E" />
          <path d="M17.8 31.6L23.5 25.9L29.2 31.6L23.5 37.3L17.8 31.6Z" fill="#00B5F8" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="3.6" fill="#38BDF8" />
          <ellipse cx="24" cy="24" rx="18" ry="6.8" stroke="#38BDF8" strokeWidth="2" />
          <ellipse cx="24" cy="24" rx="18" ry="6.8" transform="rotate(60 24 24)" stroke="#38BDF8" strokeWidth="2" />
          <ellipse cx="24" cy="24" rx="18" ry="6.8" transform="rotate(120 24 24)" stroke="#38BDF8" strokeWidth="2" />
        </svg>
      );
    case 'android':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path d="M17.5 11.8L15.1 7.7M30.5 11.8L32.9 7.7" stroke="#84CC16" strokeWidth="2" strokeLinecap="round" />
          <path d="M14 20.5C14 14.9 18.5 10.8 24 10.8C29.5 10.8 34 14.9 34 20.5H14Z" fill="#84CC16" />
          <circle cx="19.6" cy="16.2" r="1.3" fill="#FFFFFF" />
          <circle cx="28.4" cy="16.2" r="1.3" fill="#FFFFFF" />
          <rect x="14" y="22.2" width="20" height="14.5" rx="2.6" fill="#84CC16" />
          <rect x="8.8" y="22.4" width="3.6" height="10.8" rx="1.8" fill="#84CC16" />
          <rect x="35.6" y="22.4" width="3.6" height="10.8" rx="1.8" fill="#84CC16" />
          <rect x="17.5" y="36.2" width="3.8" height="6.2" rx="1.9" fill="#84CC16" />
          <rect x="26.7" y="36.2" width="3.8" height="6.2" rx="1.9" fill="#84CC16" />
        </svg>
      );
    case 'apple':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path
            d="M31.6 25.1C31.6 20.8 35.1 18.6 35.3 18.5C33.3 15.6 30.1 15.2 29.1 15.1C26.5 14.8 23.9 16.7 22.6 16.7C21.3 16.7 19.2 15.1 17 15.2C14.1 15.2 11.4 16.9 10 19.5C6.9 24.8 9.2 32.7 12.1 36.9C13.6 39 15.3 41.3 17.5 41.2C19.7 41.1 20.5 39.8 23.1 39.8C25.7 39.8 26.5 41.2 28.8 41.1C31.2 41.1 32.6 39 34 36.9C35.7 34.4 36.4 32 36.4 31.8C36.3 31.8 31.7 30 31.6 25.1Z"
            fill="#64748B"
          />
          <path
            d="M27.3 12.3C28.5 10.9 29.3 8.9 29.1 7C27.4 7.1 25.2 8.2 24 9.6C22.9 10.8 21.9 12.8 22.2 14.7C24.1 14.9 26.1 13.8 27.3 12.3Z"
            fill="#64748B"
          />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect x="7" y="7" width="34" height="34" rx="6" fill="#2563EB" />
          <path
            d="M14.5 23H24.5M19.5 23V35.5"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M34.5 25.3C33.6 24.2 32.3 23.6 30.8 23.6C28.6 23.6 27.2 24.9 27.2 26.7C27.2 28.7 28.8 29.5 31.2 30.2C33.4 30.8 35 31.6 35 33.6C35 35.6 33.4 36.9 30.9 36.9C28.9 36.9 27.3 36.1 26.4 34.8"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path
            d="M23.8 7C17.8 7 18.2 9.6 18.2 9.6L18.2 12.4H24V13.4H15.8C15.8 13.4 11 12.8 11 20C11 27.2 14.9 26.9 14.9 26.9H17.3V23.4C17.3 23.4 17.1 19.5 21.1 19.5H27.7C27.7 19.5 31.1 19.6 31.1 16.2V10.6C31.1 10.6 31.7 7 23.8 7Z"
            fill="#3776AB"
          />
          <path
            d="M24.2 41C30.2 41 29.8 38.4 29.8 38.4L29.8 35.6H24V34.6H32.2C32.2 34.6 37 35.2 37 28C37 20.8 33.1 21.1 33.1 21.1H30.7V24.6C30.7 24.6 30.9 28.5 26.9 28.5H20.3C20.3 28.5 16.9 28.4 16.9 31.8V37.4C16.9 37.4 16.3 41 24.2 41Z"
            fill="#F59E0B"
          />
          <circle cx="20.6" cy="10.4" r="1.3" fill="#FFFFFF" />
          <circle cx="27.4" cy="37.6" r="1.3" fill="#FFFFFF" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path
            d="M24 6.5L38.5 14.9V31.7L24 40.1L9.5 31.7V14.9L24 6.5Z"
            fill="#539E43"
            fillOpacity="0.14"
            stroke="#539E43"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M24 14.5L31.8 19V27.9L24 32.4L16.2 27.9V19L24 14.5Z"
            fill="#539E43"
          />
        </svg>
      );
    case 'mongodb':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path
            d="M24 7.5C24 7.5 33.2 17.5 33.2 26.8C33.2 33.4 28.4 37.9 25.1 39.2L24 42.5L22.9 39.2C19.6 37.9 14.8 33.4 14.8 26.8C14.8 17.5 24 7.5 24 7.5Z"
            fill="#10AA50"
          />
          <path d="M24 9.5V40.5" stroke="#0B6E34" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'postgresql':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <ellipse cx="24" cy="13.5" rx="12" ry="5" fill="#2563EB" fillOpacity="0.2" stroke="#2563EB" strokeWidth="2.1" />
          <path d="M12 13.5V34.5C12 37.3 17.4 39.5 24 39.5C30.6 39.5 36 37.3 36 34.5V13.5" stroke="#2563EB" strokeWidth="2.1" />
          <path d="M12 20.5C12 23.3 17.4 25.5 24 25.5C30.6 25.5 36 23.3 36 20.5" stroke="#2563EB" strokeWidth="1.9" />
          <path d="M12 27.5C12 30.3 17.4 32.5 24 32.5C30.6 32.5 36 30.3 36 27.5" stroke="#2563EB" strokeWidth="1.9" />
        </svg>
      );
    case 'mysql':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path
            d="M11 33C11.5 24.5 17.2 15.2 26.5 13.5C31.2 12.6 35.8 14.7 37.5 17.6C33.8 16.9 31.1 17.9 29.8 19.6C31.9 22 32.2 26.3 29.4 29.5C31.4 30.5 34.4 30.4 36.8 29C35.2 33 30.6 34.5 26.2 32.6C24.2 29.8 24.4 25.8 25.5 22.8C20.2 24.1 16.1 28.4 14.5 33.4L11 33Z"
            fill="#00758F"
          />
          <circle cx="29.8" cy="17.1" r="1.1" fill="#F29111" />
        </svg>
      );
    case 'docker':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <g fill="#0EA5E9">
            <rect x="13" y="21" width="4.5" height="4.2" rx="0.8" />
            <rect x="18.8" y="21" width="4.5" height="4.2" rx="0.8" />
            <rect x="24.6" y="21" width="4.5" height="4.2" rx="0.8" />
            <rect x="18.8" y="15.8" width="4.5" height="4.2" rx="0.8" />
            <rect x="24.6" y="15.8" width="4.5" height="4.2" rx="0.8" />
            <rect x="24.6" y="10.6" width="4.5" height="4.2" rx="0.8" />
          </g>
          <path
            d="M8.5 27.2H33.5C34.2 24.2 36.1 22.1 38.4 21.6C38.4 24.1 39.8 25.8 41.5 26.6C39.8 28.9 37.3 29.9 34.8 30C33.1 35.1 28.1 38.4 20.6 38.4C12.7 38.4 8.2 33.6 8.5 27.2Z"
            fill="#0284C7"
          />
          <circle cx="15.5" cy="31.2" r="1.2" fill="#FFFFFF" />
        </svg>
      );
    case 'aws':
    default:
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path
            d="M24 9L32 13.5V22.5L24 27L16 22.5V13.5L24 9Z"
            fill="#FF9900"
            fillOpacity="0.92"
          />
          <path d="M16 13.5L24 18L32 13.5M24 18V27" stroke="#FFFFFF" strokeWidth="1.5" />
          <path
            d="M11 31.5C18.5 36.2 29.2 36.5 36.8 31.8"
            stroke="#FF9900"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M34.2 30.1L38.4 31.1L36.8 35"
            stroke="#FF9900"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function TechStackCloud() {
  return (
    <div className="stack-cloud reveal-rows" role="list" aria-label="Technologies we work with">
      {TECH_LOGOS.map((tech) => (
        <div
          key={tech.id}
          role="listitem"
          className={`stack-node ${tech.offsetClass || ''}`}
        >
          <div className="stack-node-icon">
            <TechBrandMark id={tech.id} />
          </div>
          <span className="stack-node-name">{tech.name}</span>
        </div>
      ))}
    </div>
  );
}

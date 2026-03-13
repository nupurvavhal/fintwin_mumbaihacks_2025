import React from 'react';

const defaultProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  viewBox: '0 0 24 24',
};

function createIcon(paths) {
  return function Icon({ size = 24, className, children, ...props }) {
    return (
      <svg
        {...defaultProps}
        width={size}
        height={size}
        className={className}
        aria-hidden="true"
        {...props}
      >
        {paths.map((path, index) => React.cloneElement(path, { key: index }))}
        {children}
      </svg>
    );
  };
}

export const Home = createIcon([
  <path d="M3 10.5 12 3l9 7.5" />,
  <path d="M5 9.5V21h14V9.5" />,
  <path d="M9 21v-6h6v6" />,
]);

export const Shield = createIcon([
  <path d="M12 3l7 3v6c0 5-3.5 8-7 9-3.5-1-7-4-7-9V6l7-3Z" />,
]);

export const Zap = createIcon([
  <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />,
]);

export const Link = createIcon([
  <path d="M10 13a5 5 0 0 1 0-7l1.5-1.5a5 5 0 0 1 7 7L17 13" />,
  <path d="M14 11a5 5 0 0 1 0 7L12.5 19.5a5 5 0 0 1-7-7L7 11" />,
]);

export const Lock = createIcon([
  <rect x="5" y="11" width="14" height="10" rx="2" />,
  <path d="M8 11V8a4 4 0 0 1 8 0v3" />,
]);

export const AlertTriangle = createIcon([
  <path d="M12 3 2.5 19a1 1 0 0 0 .87 1.5h17.26A1 1 0 0 0 21.5 19L12 3Z" />,
  <path d="M12 9v4" />,
  <path d="M12 17h.01" />,
]);

export const X = createIcon([
  <path d="m18 6-12 12" />,
  <path d="m6 6 12 12" />,
]);

export const Search = createIcon([
  <circle cx="11" cy="11" r="7" />,
  <path d="m20 20-3.5-3.5" />,
]);

export const CheckCircle = createIcon([
  <circle cx="12" cy="12" r="9" />,
  <path d="m8.5 12 2.5 2.5 4.5-5" />,
]);

export const AlertOctagon = createIcon([
  <path d="M8 2h8l6 6v8l-6 6H8l-6-6V8l6-6Z" />,
  <path d="M12 8v5" />,
  <path d="M12 16h.01" />,
]);

export const TrendingUp = createIcon([
  <path d="M3 17l6-6 4 4 7-7" />,
  <path d="M14 8h6v6" />,
]);

export const Calendar = createIcon([
  <rect x="3" y="5" width="18" height="16" rx="2" />,
  <path d="M16 3v4" />,
  <path d="M8 3v4" />,
  <path d="M3 10h18" />,
]);

export const CheckCircle2 = CheckCircle;

export const AlertCircle = createIcon([
  <circle cx="12" cy="12" r="9" />,
  <path d="M12 8v5" />,
  <path d="M12 16h.01" />,
]);

export const MessageSquare = createIcon([
  <path d="M4 5h16v11H8l-4 4V5Z" />,
]);

export const TrendingDown = createIcon([
  <path d="M3 7l6 6 4-4 7 7" />,
  <path d="M14 16h6v-6" />,
]);

export const Bot = createIcon([
  <rect x="5" y="8" width="14" height="10" rx="2" />,
  <path d="M12 4v4" />,
  <path d="M8 12h.01" />,
  <path d="M16 12h.01" />,
  <path d="M9 16h6" />,
]);

export const Camera = createIcon([
  <path d="M4 7h4l2-2h4l2 2h4v12H4V7Z" />,
  <circle cx="12" cy="13" r="4" />,
]);

export const Scan = createIcon([
  <path d="M4 7V4h3" />,
  <path d="M20 7V4h-3" />,
  <path d="M4 17v3h3" />,
  <path d="M20 17v3h-3" />,
  <path d="M6 12h12" />,
]);

export const Target = createIcon([
  <circle cx="12" cy="12" r="8" />,
  <circle cx="12" cy="12" r="4" />,
  <circle cx="12" cy="12" r="1" />,
]);

export const MessageCircle = createIcon([
  <path d="M21 11.5a8.5 8.5 0 1 1-4-7.1" />,
  <path d="M8 19l-3 2 .8-3" />,
]);

export const CreditCard = createIcon([
  <rect x="3" y="5" width="18" height="14" rx="2" />,
  <path d="M3 10h18" />,
  <path d="M7 15h4" />,
]);

export const Calculator = createIcon([
  <rect x="6" y="3" width="12" height="18" rx="2" />,
  <path d="M8.5 7h7" />,
  <path d="M9 12h.01" />,
  <path d="M12 12h.01" />,
  <path d="M15 12h.01" />,
  <path d="M9 16h.01" />,
  <path d="M12 16h.01" />,
  <path d="M15 16h.01" />,
]);

export const FileText = createIcon([
  <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z" />,
  <path d="M14 3v6h6" />,
  <path d="M8 13h8" />,
  <path d="M8 17h8" />,
]);

export const Send = createIcon([
  <path d="M22 2 11 13" />,
  <path d="M22 2 15 22l-4-9-9-4 20-7Z" />,
]);

export const Sparkles = createIcon([
  <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3Z" />,
  <path d="M19 15l.75 2.25L22 18l-2.25.75L19 21l-.75-2.25L16 18l2.25-.75L19 15Z" />,
  <path d="M5 14l.75 2.25L8 17l-2.25.75L5 20l-.75-2.25L2 17l2.25-.75L5 14Z" />,
]);

export const Users = createIcon([
  <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />,
  <circle cx="10" cy="7" r="3" />,
  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />,
  <path d="M16 4.13a4 4 0 0 1 0 7.75" />,
]);

export const Check = createIcon([
  <path d="m5 12 5 5L20 7" />,
]);

export const Tag = createIcon([
  <path d="M20 12 12 20 4 12V4h8l8 8Z" />,
  <circle cx="8.5" cy="8.5" r="1" />,
]);

export default {
  Home,
  Shield,
  Zap,
  Link,
  Lock,
  AlertTriangle,
  X,
  Search,
  CheckCircle,
  AlertOctagon,
  TrendingUp,
  Calendar,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  TrendingDown,
  Bot,
  Camera,
  Scan,
  Target,
  MessageCircle,
  CreditCard,
  Calculator,
  FileText,
  Send,
  Sparkles,
  Users,
  Check,
  Tag,
};
import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import './CapsuleButton.css';

export type CapsuleVariant =
  | 'light'
  | 'ink'
  | 'monochrome'
  | 'ghost-dark'
  | 'ghost-light'
  | 'nav-cta';

export interface CapsuleButtonProps {
  id?: string;
  variant?: CapsuleVariant;
  size?: 'default' | 'sm';
  fullWidth?: boolean;
  to?: string;
  href?: string;
  external?: boolean;
  type?: ButtonHTMLAttributes<HTMLButtonElement>['type'];
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}

const VARIANT_CLASS: Record<CapsuleVariant, string> = {
  light: 'btn-editorial-light',
  ink: 'btn-editorial-ink',
  monochrome: 'btn-editorial-monochrome',
  'ghost-dark': 'btn-editorial-ghost-dark',
  'ghost-light': 'btn-editorial-ghost-light',
  'nav-cta': 'nav-cta-pill'
};

export function CapsuleButton({
  id,
  variant = 'light',
  size = 'default',
  fullWidth = false,
  to,
  href,
  external = false,
  type = 'button',
  className = '',
  onClick,
  children
}: CapsuleButtonProps) {
  const classes = [
    VARIANT_CLASS[variant],
    size === 'sm' ? 'btn-editorial-sm' : '',
    fullWidth ? 'btn-editorial-full' : '',
    className
  ]
    .filter(Boolean)
    .join(' ');

  function handleMouseMove(e: MouseEvent<HTMLElement>) {
    if (window.matchMedia && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    el.style.setProperty('--btn-mx', `${relX.toFixed(1)}px`);
    el.style.setProperty('--btn-my', `${relY.toFixed(1)}px`);

    const reduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) {
      const magX = (relX / rect.width - 0.5) * 5;
      const magY = (relY / rect.height - 0.5) * 3.5;
      el.style.setProperty('--mag-x', `${magX.toFixed(2)}px`);
      el.style.setProperty('--mag-y', `${magY.toFixed(2)}px`);
    }
  }

  function handleMouseLeave(e: MouseEvent<HTMLElement>) {
    const el = e.currentTarget;
    el.style.setProperty('--mag-x', '0px');
    el.style.setProperty('--mag-y', '0px');
  }

  if (to) {
    return (
      <Link
        id={id}
        to={to}
        className={classes}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        id={id}
        href={href}
        className={classes}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      id={id}
      type={type}
      className={classes}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </button>
  );
}

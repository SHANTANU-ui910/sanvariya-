import type { ReactNode } from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
}: SectionHeaderProps) {
  const centered = align === 'center';
  return (
    <div className={`${centered ? 'text-center mx-auto max-w-2xl' : 'max-w-xl'} mb-14 sm:mb-16 ${className}`}>
      <p className={`section-eyebrow ${centered ? 'justify-center' : ''}`}>
        <span className="w-8 h-px bg-teal-600/40" />
        {eyebrow}
        {centered && <span className="w-8 h-px bg-teal-600/40" />}
      </p>
      <h2 className={`section-title ${centered ? 'text-center' : ''}`}>{title}</h2>
      {subtitle && (
        <p className={`section-subtitle ${centered ? 'mx-auto text-center' : ''}`}>{subtitle}</p>
      )}
    </div>
  );
}

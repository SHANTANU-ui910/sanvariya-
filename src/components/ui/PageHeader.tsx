import type { ReactNode } from 'react';

interface PageHeaderProps {
  label: string;
  title: ReactNode;
  subtitle?: string;
  centered?: boolean;
}

export default function PageHeader({ label, title, subtitle, centered = true }: PageHeaderProps) {
  return (
    <div className={`max-w-2xl ${centered ? 'mx-auto text-center' : ''} px-5 sm:px-6 pt-8 pb-10`}>
      <p className={`eyebrow ${centered ? 'justify-center' : ''}`}>
        <span className="w-8 h-px bg-[#A4C3B2]" />{label}{centered && <span className="w-8 h-px bg-[#A4C3B2]" />}
      </p>
      <h1 className={`section-title text-3xl sm:text-4xl ${centered ? 'text-center' : ''}`}>{title}</h1>
      {subtitle && <p className={`section-subtitle text-sm sm:text-base mt-3 ${centered ? 'mx-auto text-center' : ''}`}>{subtitle}</p>}
    </div>
  );
}

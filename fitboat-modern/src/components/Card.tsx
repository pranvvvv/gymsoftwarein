// Reusable Card component

import clsx from 'clsx';

interface CardProps {
  title?: string;
  subtitle?: string;
  icon?: React.ReactNode;
  value?: string | number;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
  gradient?: boolean;
}

export default function Card({
  title,
  subtitle,
  icon,
  value,
  trend,
  trendValue,
  children,
  className,
  onClick,
  gradient = false,
}: CardProps) {
  function RenderIcon({ icon }: { icon: any }) {
    if (!icon) return null;
    if (typeof icon !== 'string') return <>{icon}</>;

    // simple mapping from emoji-like strings to SVGs
    const map: Record<string, React.ReactNode> = {
      '📈': <svg className="w-8 h-8 text-gray-700" viewBox="0 0 24 24" fill="none" aria-hidden><path d="M3 17l6-6 4 4 8-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
      '👥': <svg className="w-8 h-8 text-gray-700" viewBox="0 0 24 24" fill="none" aria-hidden><path d="M17 21v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/><path d="M9 7a4 4 0 110-8 4 4 0 010 8zM20 8a2 2 0 11-4 0 2 2 0 014 0z" stroke="currentColor" strokeWidth="1.2"/></svg>,
      '💰': <svg className="w-8 h-8 text-gray-700" viewBox="0 0 24 24" fill="none" aria-hidden><rect x="2" y="6" width="20" height="12" rx="2" stroke="currentColor" strokeWidth="1.2"/><path d="M7 10h10" stroke="currentColor" strokeWidth="1"/></svg>,
      '📊': <svg className="w-8 h-8 text-gray-700" viewBox="0 0 24 24" fill="none" aria-hidden><path d="M3 3v18h18" stroke="currentColor" strokeWidth="1.2"/><path d="M9 13v5M15 8v10M21 3v15" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/></svg>,
      '💪': <svg className="w-8 h-8 text-gray-700" viewBox="0 0 24 24" fill="none" aria-hidden><path d="M2 12h4l6-6 4 4 6-6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
      '⏰': <svg className="w-8 h-8 text-gray-700" viewBox="0 0 24 24" fill="none" aria-hidden><circle cx="12" cy="13" r="7" stroke="currentColor" strokeWidth="1.2"/><path d="M12 9v4l2 1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
      '🔄': <svg className="w-8 h-8 text-gray-700" viewBox="0 0 24 24" fill="none" aria-hidden><path d="M21 12a9 9 0 10-9 9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/><path d="M21 3v6h-6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
      '📅': <svg className="w-8 h-8 text-gray-700" viewBox="0 0 24 24" fill="none" aria-hidden><rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.2"/><path d="M16 2v4M8 2v4M3 10h18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
      '✅': <svg className="w-8 h-8 text-green-600" viewBox="0 0 24 24" fill="none" aria-hidden><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    };

    return <>{map[icon] ?? <span className="text-3xl">{icon}</span>}</>;
  }
  return (
    <div
      onClick={onClick}
      className={clsx(
        'rounded-xl p-6 transition transform duration-100 cursor-pointer',
        gradient
          ? 'bg-gradient-to-br from-primary-50 to-teal-50 border border-primary-200'
          : 'bg-white border border-gray-200',
        'hover:shadow-elevated hover:-translate-y-1',
        onClick && 'cursor-pointer',
        className
      )}
    >
      {/* Header with icon and title */}
      {(icon || title) && (
        <div className="flex items-start justify-between mb-4">
          <div>
            {title && <h3 className="font-semibold text-gray-900">{title}</h3>}
            {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
          </div>
          {icon && <div className="text-3xl"><RenderIcon icon={icon} /></div>}
        </div>
      )}

      {/* Value and trend */}
      {value !== undefined && (
        <div className="mb-4">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-gray-900">{value}</span>
            {trend && (
              <span
                className={clsx(
                  'text-xs font-semibold',
                  trend === 'up' && 'text-green-600',
                  trend === 'down' && 'text-red-600',
                  trend === 'neutral' && 'text-gray-500'
                )}
              >
                {trend === 'up' && '↑'} {trend === 'down' && '↓'} {trendValue}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Children */}
      {children}
    </div>
  );
}

import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'sm' | 'md' | 'lg';
}

export function Card({ children, className, hover = false, padding = 'md' }: CardProps) {
  const paddingClasses = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  return (
    <div 
      className={cn(
        'bg-white rounded-2xl shadow-lg border border-gray-100',
        hover && 'hover:shadow-xl hover:-translate-y-1 transition-all duration-300',
        paddingClasses[padding],
        className
      )}
    >
      {children}
    </div>
  );
}
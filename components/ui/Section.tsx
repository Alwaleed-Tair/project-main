import { cn } from '@/lib/utils';
import { Container } from './Container';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  containerSize?: 'sm' | 'md' | 'lg' | 'xl';
  padding?: 'sm' | 'md' | 'lg' | 'xl';
  background?: 'none' | 'light' | 'gradient';
}

export function Section({ 
  children, 
  className, 
  containerSize = 'lg', 
  padding = 'lg',
  background = 'none' 
}: SectionProps) {
  const paddingClasses = {
    sm: 'py-8',
    md: 'py-12',
    lg: 'py-16 lg:py-20',
    xl: 'py-20 lg:py-24',
  };

  const backgroundClasses = {
    none: '',
    light: 'bg-gray-50',
    gradient: 'bg-gradient-to-br from-blue-50 to-green-50',
  };

  return (
    <section className={cn(paddingClasses[padding], backgroundClasses[background], className)}>
      <Container size={containerSize}>
        {children}
      </Container>
    </section>
  );
}
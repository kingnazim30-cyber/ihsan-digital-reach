import { cn } from '@/lib/utils';

interface PageHeaderProps {
  label: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
}

export function PageHeader({ 
  label, 
  title, 
  subtitle, 
  align = 'center',
  className 
}: PageHeaderProps) {
  const alignClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  };

  return (
    <section className={cn(
      "relative py-10 md:py-14 bg-primary islamic-pattern overflow-hidden",
      className
    )}>
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary to-emerald-dark/80" />
      
      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className={cn(
          "max-w-3xl mx-auto flex flex-col",
          alignClasses[align]
        )}>
          {/* Label */}
          <p className="text-secondary font-semibold tracking-wider uppercase mb-2 text-sm md:text-base">
            {label}
          </p>
          
          {/* Title - Reduced size by ~25-30% */}
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-3 leading-tight">
            {title}
          </h1>
          
          {/* Subtitle - Optional, smaller and lighter */}
          {subtitle && (
            <p className="text-primary-foreground/80 text-sm md:text-base leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
      </div>
      
      {/* Subtle bottom divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-foreground/20 to-transparent" />
    </section>
  );
}

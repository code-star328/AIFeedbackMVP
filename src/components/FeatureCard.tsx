import React from 'react';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({
  icon: Icon,
  title,
  description,
  className
}) => {
  return (
    <div className={cn(
      "group relative p-6 glass rounded-xl transition-all duration-300",
      "hover:scale-105 hover:glow-primary",
      "border border-border/50 hover:border-primary/30",
      className
    )}>
      {/* Background gradient effect */}
      <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-300" />
      
      <div className="relative z-10 space-y-4">
        <div className="p-3 bg-gradient-primary rounded-lg w-fit group-hover:glow-primary transition-all duration-300">
          <Icon className="w-6 h-6 text-primary-foreground" />
        </div>
        
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-foreground group-hover:gradient-text transition-all duration-300">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {description}
          </p>
        </div>
      </div>
      
      {/* Floating decorative elements */}
      <div className="absolute top-4 right-4 w-2 h-2 bg-accent/30 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-float" />
      <div className="absolute bottom-6 right-8 w-1 h-1 bg-primary/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-float" style={{ animationDelay: '0.5s' }} />
    </div>
  );
};
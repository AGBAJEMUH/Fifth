import { Card } from '@/components/ui/card';
import { TrendingUp, AlertCircle } from 'lucide-react';

interface GapCalloutProps {
  skill: string;
  impact: string;
}

export function GapCallout({ skill, impact }: GapCalloutProps) {
  return (
    <Card className="relative p-4 bg-surface border-magenta/30">
      {/* Arrow pointing to radar */}
      <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-4 h-4 bg-surface border-l border-t border-magenta/30 rotate-45" />

      {/* Header */}
      <div className="flex items-center gap-2 mb-2">
        <AlertCircle className="w-4 h-4 text-magenta" />
        <span className="text-xs font-mono uppercase tracking-wider text-magenta">
          Gap Detected
        </span>
      </div>

      {/* Skill */}
      <p className="text-lg font-heading font-semibold text-text-primary mb-2">
        {skill}
      </p>

      {/* Impact */}
      <div className="flex items-center gap-2 text-sm text-text-secondary">
        <TrendingUp className="w-4 h-4 text-cyan" />
        <span>{impact}</span>
      </div>
    </Card>
  );
}

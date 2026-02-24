import { Badge } from '@/components/ui/badge';
import { Sparkles } from 'lucide-react';

interface SuggestionBubbleProps {
  text: string;
}

export function SuggestionBubble({ text }: SuggestionBubbleProps) {
  return (
    <div className="relative animate-float-slow">
      {/* Bubble */}
      <div className="relative bg-surface border border-border/50 rounded-2xl p-6 shadow-card">
        {/* AI Badge */}
        <Badge
          variant="outline"
          className="absolute -top-2 right-4 text-[10px] tracking-wider uppercase font-mono border-cyan/40 text-cyan bg-charcoal flex items-center gap-1"
        >
          <Sparkles className="w-3 h-3" />
          AI Generated
        </Badge>

        {/* Bubble tail */}
        <div
          className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-surface border-r border-b border-border/50 rotate-45"
          style={{ clipPath: 'polygon(0 100%, 100% 100%, 100% 0)' }}
        />

        {/* Text */}
        <p className="text-lg md:text-xl text-text-primary text-center font-heading">
          {text}
        </p>
      </div>
    </div>
  );
}

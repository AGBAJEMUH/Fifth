import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface ComparisonCardProps {
  category: string;
  title: string;
  metrics: string[];
  image: string;
  highlighted?: boolean;
}

export function ComparisonCard({
  category,
  title,
  metrics,
  image,
  highlighted = false,
}: ComparisonCardProps) {
  return (
    <Card
      className={`relative overflow-hidden bg-charcoal-light/80 border-border/50 transition-all duration-300 hover:-translate-y-1 hover:border-cyan/30 ${
        highlighted ? 'border-glow-cyan' : ''
      }`}
    >
      {/* Image */}
      <div className="relative h-[55%] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-light via-transparent to-transparent" />
        
        {/* Category badge */}
        <Badge
          variant="outline"
          className="absolute top-3 left-3 text-[10px] tracking-wider uppercase font-mono border-cyan/40 text-cyan bg-charcoal/80"
        >
          {category}
        </Badge>
      </div>

      {/* Content */}
      <div className="p-4 pt-2">
        <h3 className="text-lg font-heading font-semibold text-text-primary mb-3">
          {title}
        </h3>
        
        <div className="space-y-1.5">
          {metrics.map((metric, i) => (
            <p
              key={i}
              className="text-xs font-mono text-text-secondary"
            >
              {metric}
            </p>
          ))}
        </div>
      </div>
    </Card>
  );
}

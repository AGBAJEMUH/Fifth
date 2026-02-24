import { Card } from '@/components/ui/card';

interface DataStackCardProps {
  country: string;
  sources: string;
}

export function DataStackCard({ country, sources }: DataStackCardProps) {
  return (
    <Card className="p-4 bg-charcoal/60 border-border/40 hover:border-cyan/30 transition-all duration-300">
      <div className="flex items-center gap-3">
        <div className="w-2 h-2 rounded-full bg-cyan glow-cyan-sm" />
        <div>
          <p className="text-sm font-mono text-text-primary">{country}</p>
          <p className="text-xs text-text-secondary">{sources}</p>
        </div>
      </div>
    </Card>
  );
}

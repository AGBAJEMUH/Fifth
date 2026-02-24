import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

interface PricingCardProps {
  name: string;
  price: string;
  period?: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
  onCtaClick?: () => void;
}

export function PricingCard({
  name,
  price,
  period,
  features,
  cta,
  highlighted = false,
  onCtaClick,
}: PricingCardProps) {
  return (
    <Card
      className={`relative overflow-hidden p-6 bg-charcoal-light/80 border-border/50 transition-all duration-300 hover:-translate-y-1 ${
        highlighted
          ? 'border-cyan/50 shadow-glow-cyan scale-105'
          : 'hover:border-cyan/20'
      }`}
    >
      {highlighted && (
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan to-transparent" />
      )}

      {/* Header */}
      <div className="mb-6">
        <h3 className="text-lg font-heading font-semibold text-text-primary mb-2">
          {name}
        </h3>
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-heading font-bold text-cyan">
            {price}
          </span>
          {period && (
            <span className="text-sm text-text-secondary">{period}</span>
          )}
        </div>
      </div>

      {/* Features */}
      <ul className="space-y-3 mb-8">
        {features.map((feature, i) => (
          <li key={i} className="flex items-start gap-2">
            <Check className="w-4 h-4 text-cyan mt-0.5 flex-shrink-0" />
            <span className="text-sm text-text-secondary">{feature}</span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <Button
        onClick={onCtaClick}
        className={`w-full ${
          highlighted
            ? 'bg-cyan text-charcoal hover:bg-cyan/90'
            : 'bg-charcoal border border-cyan/30 text-cyan hover:bg-cyan/10'
        }`}
      >
        {cta}
      </Button>
    </Card>
  );
}

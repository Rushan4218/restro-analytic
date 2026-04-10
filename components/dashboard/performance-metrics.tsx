'use client';

import { TrendingUp, TrendingDown } from 'lucide-react';

interface MetricItem {
  label: string;
  value: string | number;
  change: number;
  unit?: string;
}

interface PerformanceMetricsProps {
  title: string;
  metrics: MetricItem[];
}

export function PerformanceMetrics({ title, metrics }: PerformanceMetricsProps) {
  return (
    <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
      <h3 className="mb-5 text-lg font-semibold text-foreground">{title}</h3>
      <div className="space-y-4">
        {metrics.map((metric, idx) => (
          <div key={idx} className="flex items-center justify-between border-b border-border/40 pb-4 last:border-0 last:pb-0">
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">{metric.label}</p>
              <p className="mt-1 text-2xl font-bold text-foreground">
                {metric.value}
                {metric.unit && <span className="text-sm font-normal text-muted-foreground ml-1">{metric.unit}</span>}
              </p>
            </div>
            <div className={`flex items-center gap-1 rounded-full px-3 py-1 text-sm font-medium ${metric.change >= 0 ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'}`}>
              {metric.change >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
              <span>{Math.abs(metric.change)}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

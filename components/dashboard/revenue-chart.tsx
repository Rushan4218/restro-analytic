'use client';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
  Legend,
} from 'recharts';
import { RevenueData } from '@/lib/mock-data';

interface RevenueChartProps {
  data: RevenueData[];
  height?: number;
}

export function RevenueChart({ data, height = 250 }: RevenueChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3} />
            <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="colorTarget" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--color-secondary)" stopOpacity={0.3} />
            <stop offset="95%" stopColor="var(--color-secondary)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
        <XAxis dataKey="time" stroke="var(--color-muted-foreground)" style={{ fontSize: '12px' }} />
        <YAxis stroke="var(--color-muted-foreground)" style={{ fontSize: '12px' }} />
        <Tooltip
          contentStyle={{
            backgroundColor: 'var(--color-card)',
            border: '1px solid var(--color-border)',
            borderRadius: '8px',
          }}
          labelStyle={{ color: 'var(--color-foreground)' }}
          formatter={(value) => `$${value.toLocaleString()}`}
        />
        <Legend />
        <Area
          type="monotone"
          dataKey="revenue"
          stroke="var(--color-primary)"
          fillOpacity={1}
          fill="url(#colorRevenue)"
          name="Actual Revenue"
        />
        <Area
          type="monotone"
          dataKey="target"
          stroke="var(--color-secondary)"
          fillOpacity={1}
          fill="url(#colorTarget)"
          name="Target"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

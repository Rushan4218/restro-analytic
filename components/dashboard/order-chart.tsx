'use client';

import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { OrderData } from '@/lib/mock-data';

interface OrderChartProps {
  data: OrderData[];
  height?: number;
}

export function OrderChart({ data, height = 250 }: OrderChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <ComposedChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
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
        />
        <Legend />
        <Bar dataKey="orders" fill="var(--color-primary)" name="Total Orders" />
        <Bar dataKey="pending" fill="var(--color-warning)" name="Pending Orders" />
      </ComposedChart>
    </ResponsiveContainer>
  );
}

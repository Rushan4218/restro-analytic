'use client';

import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart } from 'recharts';

interface CustomerTrafficData {
  time: string;
  customers: number;
  avgSpend: number;
}

interface CustomerTrafficProps {
  data: CustomerTrafficData[];
  height?: number;
}

export function CustomerTrafficChart({ data, height = 300 }: CustomerTrafficProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <ComposedChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
        <XAxis dataKey="time" stroke="var(--color-muted-foreground)" style={{ fontSize: '12px' }} />
        <YAxis stroke="var(--color-muted-foreground)" style={{ fontSize: '12px' }} />
        <Tooltip
          contentStyle={{
            backgroundColor: 'var(--color-card)',
            border: `1px solid var(--color-border)`,
            borderRadius: '8px',
          }}
          labelStyle={{ color: 'var(--color-foreground)' }}
        />
        <Legend />
        <Bar dataKey="customers" fill="var(--color-primary)" name="Total Customers" />
        <Line type="monotone" dataKey="avgSpend" stroke="var(--color-secondary)" strokeWidth={2} name="Avg Spend ($)" yAxisId="right" />
        <YAxis yAxisId="right" orientation="right" stroke="var(--color-muted-foreground)" style={{ fontSize: '12px' }} />
      </ComposedChart>
    </ResponsiveContainer>
  );
}

'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface StaffData {
  name: string;
  ordersServed: number;
  avgRating: number;
  ordersCompleted: number;
}

interface StaffPerformanceProps {
  data: StaffData[];
  height?: number;
}

export function StaffPerformanceChart({ data, height = 300 }: StaffPerformanceProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
        <XAxis dataKey="name" stroke="var(--color-muted-foreground)" style={{ fontSize: '12px' }} />
        <YAxis stroke="var(--color-muted-foreground)" style={{ fontSize: '12px' }} />
        <Tooltip
          contentStyle={{
            backgroundColor: 'var(--color-card)',
            border: `1px solid var(--color-border)`,
            borderRadius: '8px',
          }}
          labelStyle={{ color: 'var(--color-foreground)' }}
          formatter={(value) => {
            if (typeof value === 'number' && value < 10) {
              return value.toFixed(1);
            }
            return value;
          }}
        />
        <Legend />
        <Bar dataKey="ordersServed" fill="var(--color-primary)" name="Orders Served" />
        <Bar dataKey="ordersCompleted" fill="var(--color-secondary)" name="Completed Orders" />
      </BarChart>
    </ResponsiveContainer>
  );
}

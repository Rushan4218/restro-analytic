'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { CreditCard, Wallet, DollarSign } from 'lucide-react';

interface PaymentData {
  name: string;
  value: number;
  color: string;
}

interface PaymentMethodsProps {
  data: PaymentData[];
  height?: number;
}

const paymentIcons: Record<string, React.ReactNode> = {
  'Card': <CreditCard className="h-4 w-4" />,
  'Cash': <DollarSign className="h-4 w-4" />,
  'Digital': <Wallet className="h-4 w-4" />,
};

export function PaymentMethodsChart({ data, height = 300 }: PaymentMethodsProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="space-y-4">
      <div className="h-80">
        <ResponsiveContainer width="100%" height={height}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--color-card)',
                border: `1px solid var(--color-border)`,
                borderRadius: '8px',
              }}
              formatter={(value) => [`$${value}`, 'Amount']}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {data.map((method, idx) => (
          <div key={idx} className="flex items-center justify-between rounded-lg border border-border/40 bg-muted/30 p-3">
            <div className="flex items-center gap-3">
              <div className="rounded-full p-2" style={{ backgroundColor: method.color + '20' }}>
                {paymentIcons[method.name]}
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">{method.name}</p>
                <p className="text-xs text-muted-foreground">${method.value.toLocaleString()}</p>
              </div>
            </div>
            <p className="text-sm font-semibold text-foreground">{((method.value / total) * 100).toFixed(1)}%</p>
          </div>
        ))}
      </div>
    </div>
  );
}

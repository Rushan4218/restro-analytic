'use client';

import { Star } from 'lucide-react';
import { TopDish } from '@/lib/mock-data';

interface TopDishesProps {
  dishes: TopDish[];
}

export function TopDishes({ dishes }: TopDishesProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-foreground">Top Performers</h3>
      <div className="space-y-2">
        {dishes.map((dish) => (
          <div key={dish.id} className="rounded-lg border border-border bg-card p-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{dish.name}</p>
                <p className="text-xs text-muted-foreground mt-1">{dish.orders} orders</p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <p className="text-sm font-bold text-primary">${dish.revenue}</p>
                <div className="flex items-center gap-1">
                  <Star className="h-3 w-3 fill-warning text-warning" />
                  <span className="text-xs font-medium text-foreground">{dish.rating}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

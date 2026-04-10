'use client';

import { AlertTriangle, AlertCircle, TrendingDown } from 'lucide-react';
import { InventoryItem } from '@/lib/mock-data';

interface InventoryAlertsProps {
  items: InventoryItem[];
}

export function InventoryAlerts({ items }: InventoryAlertsProps) {
  const criticalItems = items.filter((item) => item.status === 'critical');
  const lowItems = items.filter((item) => item.status === 'low');

  const getAlertIcon = (status: InventoryItem['status']) => {
    switch (status) {
      case 'critical':
        return <AlertTriangle className="h-4 w-4 text-destructive" />;
      case 'low':
        return <AlertCircle className="h-4 w-4 text-warning" />;
      default:
        return <TrendingDown className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getAlertStyle = (status: InventoryItem['status']) => {
    switch (status) {
      case 'critical':
        return 'bg-destructive/10 border-destructive/30';
      case 'low':
        return 'bg-warning/10 border-warning/30';
      default:
        return 'bg-muted/10 border-muted/30';
    }
  };

  const alertItems = [...criticalItems, ...lowItems];

  if (alertItems.length === 0) {
    return (
      <div className="rounded-lg border border-border bg-card p-4 text-center">
        <p className="text-sm text-muted-foreground">All inventory levels are healthy</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold text-foreground">Inventory Alerts</h3>
      <div className="space-y-2">
        {alertItems.map((item) => (
          <div key={item.id} className={`rounded-lg border p-3 ${getAlertStyle(item.status)}`}>
            <div className="flex items-start gap-3">
              {getAlertIcon(item.status)}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">{item.name}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {item.quantity} {item.unit} ({item.status === 'critical' ? 'CRITICAL' : 'LOW'})
                </p>
                <div className="mt-1 w-full bg-border rounded-full h-1.5 overflow-hidden">
                  <div
                    className={`h-full ${
                      item.status === 'critical'
                        ? 'bg-destructive'
                        : item.status === 'low'
                          ? 'bg-warning'
                          : 'bg-success'
                    }`}
                    style={{
                      width: `${Math.min((item.quantity / item.maxLevel) * 100, 100)}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

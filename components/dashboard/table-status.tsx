'use client';

import { Users, Clock, AlertCircle } from 'lucide-react';
import { TableStatus } from '@/lib/mock-data';

interface TableStatusProps {
  tables: TableStatus[];
}

export function TableStatusSection({ tables }: TableStatusProps) {
  const getStatusColor = (status: TableStatus['status']) => {
    switch (status) {
      case 'available':
        return 'bg-success/10 border-success/30 text-success';
      case 'occupied':
        return 'bg-primary/10 border-primary/30 text-primary';
      case 'reserved':
        return 'bg-info/10 border-info/30 text-info';
      case 'maintenance':
        return 'bg-warning/10 border-warning/30 text-warning';
      default:
        return 'bg-muted/10 border-muted/30 text-muted-foreground';
    }
  };

  const getStatusIcon = (status: TableStatus['status']) => {
    switch (status) {
      case 'available':
        return null;
      case 'occupied':
        return <Users className="h-4 w-4" />;
      case 'reserved':
        return <Clock className="h-4 w-4" />;
      case 'maintenance':
        return <AlertCircle className="h-4 w-4" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold text-foreground">Floor Status</h3>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {tables.map((table) => (
          <div
            key={table.id}
            className={`rounded-lg border p-3 text-center transition-all ${getStatusColor(table.status)}`}
          >
            <div className="flex items-center justify-center gap-1">
              {getStatusIcon(table.status)}
              <span className="text-xs font-medium">{table.name}</span>
            </div>
            {table.guests && (
              <p className="text-xs opacity-75 mt-1">
                {table.guests} guests
              </p>
            )}
            {table.orderedAt && (
              <p className="text-xs opacity-75 mt-1">
                {table.orderedAt}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

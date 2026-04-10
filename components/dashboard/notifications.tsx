'use client';

import { AlertCircle, AlertTriangle, Check, Info } from 'lucide-react';
import { Notification } from '@/lib/mock-data';

interface NotificationsProps {
  notifications: Notification[];
}

export function Notifications({ notifications }: NotificationsProps) {
  const getIcon = (type: Notification['type']) => {
    switch (type) {
      case 'alert':
        return <AlertTriangle className="h-4 w-4 text-destructive" />;
      case 'warning':
        return <AlertCircle className="h-4 w-4 text-warning" />;
      case 'success':
        return <Check className="h-4 w-4 text-success" />;
      case 'info':
      default:
        return <Info className="h-4 w-4 text-info" />;
    }
  };

  const getStyle = (type: Notification['type'], read: boolean) => {
    const baseStyle = 'rounded-lg border p-4 transition-all';
    if (read) return `${baseStyle} bg-card/50 border-border/50`;

    switch (type) {
      case 'alert':
        return `${baseStyle} bg-destructive/10 border-destructive/30`;
      case 'warning':
        return `${baseStyle} bg-warning/10 border-warning/30`;
      case 'success':
        return `${baseStyle} bg-success/10 border-success/30`;
      case 'info':
      default:
        return `${baseStyle} bg-info/10 border-info/30`;
    }
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground">
          Notifications
          {unreadCount > 0 && (
            <span className="ml-2 inline-flex items-center justify-center rounded-full bg-destructive px-2 py-0.5 text-xs font-bold text-white">
              {unreadCount}
            </span>
          )}
        </h3>
      </div>
      <div className="space-y-2">
        {notifications.map((notif) => (
          <div key={notif.id} className={getStyle(notif.type, notif.read)}>
            <div className="flex gap-3">
              {getIcon(notif.type)}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">{notif.title}</p>
                <p className="text-xs text-muted-foreground mt-1">{notif.message}</p>
                <p className="text-xs text-muted-foreground/60 mt-2">{notif.timestamp}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { Bell, ChevronRight, AlertTriangle, TrendingUp, Users, ShoppingCart, Menu, X } from 'lucide-react';
import { KPICard } from '@/components/dashboard/kpi-card';
import { RevenueChart } from '@/components/dashboard/revenue-chart';
import { OrderChart } from '@/components/dashboard/order-chart';
import { InventoryAlerts } from '@/components/dashboard/inventory-alerts';
import { Notifications } from '@/components/dashboard/notifications';
import { TopDishes } from '@/components/dashboard/top-dishes';
import { CustomerTrafficChart } from '@/components/dashboard/customer-traffic';
import { PaymentMethodsChart } from '@/components/dashboard/payment-methods';
import {
  dashboardMetrics,
  revenueChartData,
  orderChartData,
  inventoryItems,
  notifications,
  topDishes,
  customerTrafficData,
  paymentMethodsData,
} from '@/lib/mock-data';

export default function MobileDashboard() {
  const [expandedSection, setExpandedSection] = useState<string | null>('kpi');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setMenuOpen(false);
  };

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'sales', label: 'Sales' },
    { id: 'customers', label: 'Customers' },
    { id: 'inventory', label: 'Inventory' },
    { id: 'traffic', label: 'Traffic' },
    { id: 'payments', label: 'Payments' },
  ];

  const quickActions = [
    { label: 'New Order', icon: ShoppingCart, color: 'bg-primary/10 text-primary' },
    { label: 'Check Tables', icon: Users, color: 'bg-secondary/10 text-secondary' },
    { label: 'Alerts', icon: AlertTriangle, color: 'bg-warning/10 text-warning' },
    { label: 'Reports', icon: TrendingUp, color: 'bg-info/10 text-info' },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-card shadow-sm">
        <div className="flex h-14 items-center justify-between px-4">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg hover:bg-muted p-2 transition-colors"
          >
            {menuOpen ? (
              <X className="h-6 w-6 text-foreground" />
            ) : (
              <Menu className="h-6 w-6 text-foreground" />
            )}
          </button>
          <div>
            <h1 className="text-lg font-bold text-primary">RestroHub</h1>
          </div>
          <button className="relative rounded-full hover:bg-muted p-2">
            <Bell className="h-5 w-5 text-foreground" />
            <span className="absolute top-0 right-0 inline-flex items-center justify-center h-4 w-4 rounded-full bg-destructive text-white text-xs font-bold">
              3
            </span>
          </button>
        </div>
      </header>

      {/* Mobile Menu - Slide from Left */}
      <div
        className={`fixed inset-0 z-30 transition-opacity duration-300 ${
          menuOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={() => setMenuOpen(false)}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <nav
        className={`fixed left-0 top-0 z-40 h-screen w-64 bg-card border-r border-border shadow-lg transition-transform duration-300 ease-out ${
          menuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Menu Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <h2 className="text-lg font-bold text-primary">Menu</h2>
            <button
              onClick={() => setMenuOpen(false)}
              className="rounded-lg hover:bg-muted p-2 transition-colors"
            >
              <X className="h-5 w-5 text-foreground" />
            </button>
          </div>

          {/* Tab Navigation */}
          <div className="flex-1 overflow-y-auto">
            <div className="space-y-2 p-4">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-all ${
                    activeTab === tab.id
                      ? 'bg-primary text-primary-foreground'
                      : 'text-foreground hover:bg-muted'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="space-y-3 p-4">
        {/* Quick Actions */}
        <div className="grid grid-cols-4 gap-2">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.label}
                className={`flex flex-col items-center justify-center rounded-lg p-3 transition-all ${action.color}`}
              >
                <Icon className="h-5 w-5 mb-1" />
                <span className="text-xs font-medium text-center">{action.label}</span>
              </button>
            );
          })}
        </div>

        {/* KPI Summary - Sticky Horizontal Scroll */}
        <div>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            <div className="min-w-72">
              <KPICard
                title="Today&apos;s Revenue"
                value={`$${dashboardMetrics.todayRevenue.toLocaleString()}`}
                change={dashboardMetrics.revenueGrowth}
                isPositive={true}
              />
            </div>
            <div className="min-w-72">
              <KPICard
                title="Total Orders"
                value={dashboardMetrics.todayOrders}
                change={dashboardMetrics.orderGrowth}
                isPositive={true}
              />
            </div>
            <div className="min-w-72">
              <KPICard
                title="Active Customers"
                value={dashboardMetrics.activeCustomers}
              />
            </div>
            <div className="min-w-72">
              <KPICard
                title="Table Occupancy"
                value={`${dashboardMetrics.tableOccupancy}%`}
              />
            </div>
          </div>
        </div>

        {/* Collapsible Sections */}

        {/* Revenue Section */}
        <div className="rounded-lg border border-border bg-card overflow-hidden">
          <button
            onClick={() => toggleSection('revenue')}
            className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
          >
            <h2 className="font-semibold text-foreground">Revenue Trend</h2>
            <ChevronRight
              className={`h-5 w-5 text-muted-foreground transition-transform ${
                expandedSection === 'revenue' ? 'rotate-90' : ''
              }`}
            />
          </button>
          {expandedSection === 'revenue' && (
            <div className="border-t border-border p-4">
              <RevenueChart data={revenueChartData} height={200} />
            </div>
          )}
        </div>

        {/* Orders Section */}
        <div className="rounded-lg border border-border bg-card overflow-hidden">
          <button
            onClick={() => toggleSection('orders')}
            className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
          >
            <h2 className="font-semibold text-foreground">Order Activity</h2>
            <ChevronRight
              className={`h-5 w-5 text-muted-foreground transition-transform ${
                expandedSection === 'orders' ? 'rotate-90' : ''
              }`}
            />
          </button>
          {expandedSection === 'orders' && (
            <div className="border-t border-border p-4">
              <OrderChart data={orderChartData} height={200} />
            </div>
          )}
        </div>

        {/* Top Dishes Section */}
        <div className="rounded-lg border border-border bg-card overflow-hidden">
          <button
            onClick={() => toggleSection('dishes')}
            className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
          >
            <h2 className="font-semibold text-foreground">Top Dishes</h2>
            <ChevronRight
              className={`h-5 w-5 text-muted-foreground transition-transform ${
                expandedSection === 'dishes' ? 'rotate-90' : ''
              }`}
            />
          </button>
          {expandedSection === 'dishes' && (
            <div className="border-t border-border p-4">
              <TopDishes dishes={topDishes} />
            </div>
          )}
        </div>

        {/* Inventory Alerts Section */}
        <div className="rounded-lg border border-border bg-card overflow-hidden">
          <button
            onClick={() => toggleSection('inventory')}
            className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
          >
            <h2 className="font-semibold text-foreground">Inventory</h2>
            <ChevronRight
              className={`h-5 w-5 text-muted-foreground transition-transform ${
                expandedSection === 'inventory' ? 'rotate-90' : ''
              }`}
            />
          </button>
          {expandedSection === 'inventory' && (
            <div className="border-t border-border p-4">
              <InventoryAlerts items={inventoryItems} />
            </div>
          )}
        </div>

        {/* Customer Traffic Section */}
        <div className="rounded-lg border border-border bg-card overflow-hidden">
          <button
            onClick={() => toggleSection('traffic')}
            className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
          >
            <h2 className="font-semibold text-foreground">Customer Traffic</h2>
            <ChevronRight
              className={`h-5 w-5 text-muted-foreground transition-transform ${
                expandedSection === 'traffic' ? 'rotate-90' : ''
              }`}
            />
          </button>
          {expandedSection === 'traffic' && (
            <div className="border-t border-border p-4">
              <CustomerTrafficChart data={customerTrafficData} height={240} />
            </div>
          )}
        </div>

        {/* Payment Methods Section */}
        <div className="rounded-lg border border-border bg-card overflow-hidden">
          <button
            onClick={() => toggleSection('payment')}
            className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
          >
            <h2 className="font-semibold text-foreground">Payment Methods</h2>
            <ChevronRight
              className={`h-5 w-5 text-muted-foreground transition-transform ${
                expandedSection === 'payment' ? 'rotate-90' : ''
              }`}
            />
          </button>
          {expandedSection === 'payment' && (
            <div className="border-t border-border p-4">
              <PaymentMethodsChart data={paymentMethodsData} height={240} />
            </div>
          )}
        </div>

        {/* Notifications Section */}
        <div className="rounded-lg border border-border bg-card overflow-hidden">
          <button
            onClick={() => toggleSection('notifications')}
            className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
          >
            <h2 className="font-semibold text-foreground">Notifications</h2>
            <ChevronRight
              className={`h-5 w-5 text-muted-foreground transition-transform ${
                expandedSection === 'notifications' ? 'rotate-90' : ''
              }`}
            />
          </button>
          {expandedSection === 'notifications' && (
            <div className="border-t border-border p-4">
              <Notifications notifications={notifications} />
            </div>
          )}
        </div>
      </main>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 border-t border-border bg-card flex items-center justify-around px-4 h-16">
        {[
          { label: 'Home', icon: '🏠' },
          { label: 'Tables', icon: '📊' },
          { label: 'Orders', icon: '📋' },
          { label: 'Menu', icon: '🍽️' },
          { label: 'Settings', icon: '⚙️' },
        ].map((item) => (
          <button
            key={item.label}
            className="flex flex-col items-center justify-center flex-1 gap-1 py-2 text-foreground hover:text-primary transition-colors"
          >
            <span className="text-lg">{item.icon}</span>
            <span className="text-xs">{item.label}</span>
          </button>
        ))}
      </div>

      {/* Custom Scrollbar Hide */}
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}

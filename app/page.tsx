'use client';

import { useState } from 'react';
import { Bell, Menu, X, TrendingUp, Users, ShoppingCart, Table, Package } from 'lucide-react';
import { KPICard } from '@/components/dashboard/kpi-card';
import { RevenueChart } from '@/components/dashboard/revenue-chart';
import { OrderChart } from '@/components/dashboard/order-chart';
import { TableStatusSection } from '@/components/dashboard/table-status';
import { InventoryAlerts } from '@/components/dashboard/inventory-alerts';
import { Notifications } from '@/components/dashboard/notifications';
import { TopDishes } from '@/components/dashboard/top-dishes';
import { CustomPieChart } from '@/components/dashboard/pie-charts';
import { HourlySalesChart } from '@/components/dashboard/hourly-sales-chart';
import { CustomerTrafficChart } from '@/components/dashboard/customer-traffic';
import { PaymentMethodsChart } from '@/components/dashboard/payment-methods';
import { StaffPerformanceChart } from '@/components/dashboard/staff-performance';
import { PerformanceMetrics } from '@/components/dashboard/performance-metrics';
import {
  dashboardMetrics,
  revenueChartData,
  orderChartData,
  tableStatuses,
  inventoryItems,
  notifications,
  topDishes,
  hourlyTrend,
  categoryDistribution,
  hourlySalesData,
  customerTrafficData,
  paymentMethodsData,
  staffPerformanceData,
  performanceMetricsData,
} from '@/lib/mock-data';

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: TrendingUp },
    { id: 'sales', label: 'Sales Analytics', icon: ShoppingCart },
    { id: 'customers', label: 'Customer Insights', icon: Users },
    { id: 'payments', label: 'Transactions', icon: ShoppingCart },
    { id: 'staff', label: 'Staff & Operations', icon: Users },
    { id: 'inventory', label: 'Inventory & Alerts', icon: Package },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-card shadow-sm">
        <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="inline-flex lg:hidden items-center justify-center rounded-md hover:bg-muted p-2"
            >
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <div>
              <h1 className="text-xl font-bold text-primary">RestroHub</h1>
              <p className="text-xs text-muted-foreground">Dashboard</p>
            </div>
          </div>
          <button className="relative rounded-full hover:bg-muted p-2">
            <Bell className="h-5 w-5 text-foreground" />
            <span className="absolute top-1 right-1 inline-flex items-center justify-center h-4 w-4 rounded-full bg-destructive text-white text-xs font-bold">
              3
            </span>
          </button>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-30 w-64 border-r border-border bg-sidebar transition-transform lg:relative lg:translate-x-0 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
          style={{ top: '64px' }}
        >
          <nav className="space-y-1 p-4">
            <div className="rounded-lg bg-primary/10 p-3 text-primary">
              <p className="text-sm font-semibold">Dashboard</p>
            </div>
            {[
              { label: 'Operations', icon: Table },
              { label: 'Orders', icon: ShoppingCart },
              { label: 'Inventory', icon: Package },
              { label: 'Analytics', icon: TrendingUp },
              { label: 'Staff', icon: Users },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  className="w-full flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-sidebar-foreground hover:bg-sidebar-accent/10 transition-colors"
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <div className="p-4 sm:p-6 lg:p-8">
            {/* Tab Navigation */}
            <div className="mb-6 flex gap-2 overflow-x-auto pb-2 border-b border-border">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-t-lg font-medium text-sm whitespace-nowrap transition-colors ${
                      activeTab === tab.id
                        ? 'border-b-2 border-primary text-primary bg-primary/5'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="space-y-6">
              {/* Overview Tab */}
              {activeTab === 'overview' && (
                <>
                  {/* KPI Cards */}
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
                    <KPICard
                      title="Today&apos;s Revenue"
                      value={`$${dashboardMetrics.todayRevenue.toLocaleString()}`}
                      change={dashboardMetrics.revenueGrowth}
                      isPositive={dashboardMetrics.revenueGrowth > 0}
                      icon={<TrendingUp className="h-8 w-8" />}
                    />
                    <KPICard
                      title="Total Orders"
                      value={dashboardMetrics.todayOrders}
                      change={dashboardMetrics.orderGrowth}
                      isPositive={dashboardMetrics.orderGrowth > 0}
                      icon={<ShoppingCart className="h-8 w-8" />}
                    />
                    <KPICard
                      title="Active Customers"
                      value={dashboardMetrics.activeCustomers}
                      icon={<Users className="h-8 w-8" />}
                    />
                    <KPICard
                      title="Table Occupancy"
                      value={`${dashboardMetrics.tableOccupancy}%`}
                      icon={<Table className="h-8 w-8" />}
                    />
                    <KPICard
                      title="Inventory Items"
                      value={inventoryItems.filter((i) => i.status === 'good').length}
                      unit={`/ ${inventoryItems.length}`}
                      icon={<Package className="h-8 w-8" />}
                    />
                  </div>

                  {/* Overview Charts */}
                  <div className="grid gap-6 lg:grid-cols-2">
                    <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                      <h2 className="mb-4 text-lg font-semibold text-foreground">Revenue Trend</h2>
                      <RevenueChart data={revenueChartData} height={280} />
                    </div>

                    <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                      <h2 className="mb-4 text-lg font-semibold text-foreground">Order Activity</h2>
                      <OrderChart data={orderChartData} height={280} />
                    </div>
                  </div>

                  {/* Key Performance Indicators */}
                  <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                    <h2 className="mb-4 text-lg font-semibold text-foreground">Key Performance Indicators</h2>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {performanceMetricsData.map((metric, idx) => (
                        <div key={idx} className="space-y-2 border-l-4 border-primary pl-4">
                          <p className="text-sm text-muted-foreground">{metric.label}</p>
                          <div className="flex items-baseline gap-2">
                            <p className="text-2xl font-bold text-foreground">{metric.value}</p>
                            <span className={`text-sm font-medium ${metric.change >= 0 ? 'text-success' : 'text-destructive'}`}>
                              {metric.change >= 0 ? '↑' : '↓'} {Math.abs(metric.change)}%
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* Sales Analytics Tab */}
              {activeTab === 'sales' && (
                <>
                  <div className="grid gap-6 lg:grid-cols-2">
                    <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                      <h2 className="mb-4 text-lg font-semibold text-foreground">Revenue Trend</h2>
                      <RevenueChart data={revenueChartData} height={280} />
                    </div>

                    <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                      <h2 className="mb-4 text-lg font-semibold text-foreground">Hourly Sales Performance</h2>
                      <HourlySalesChart data={hourlySalesData} height={280} />
                    </div>
                  </div>

                  <div className="grid gap-6 lg:grid-cols-3">
                    <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                      <CustomPieChart data={hourlyTrend} title="Revenue by Period" height={280} />
                    </div>

                    <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                      <CustomPieChart data={categoryDistribution} title="Sales by Category" height={280} />
                    </div>

                    <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                      <TopDishes dishes={topDishes} />
                    </div>
                  </div>
                </>
              )}

              {/* Customer Insights Tab */}
              {activeTab === 'customers' && (
                <>
                  <div className="grid gap-6 lg:grid-cols-2">
                    <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                      <h2 className="mb-4 text-lg font-semibold text-foreground">Customer Traffic & Spend</h2>
                      <CustomerTrafficChart data={customerTrafficData} height={280} />
                    </div>

                    <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                      <h2 className="mb-4 text-lg font-semibold text-foreground">Order Activity</h2>
                      <OrderChart data={orderChartData} height={280} />
                    </div>
                  </div>
                </>
              )}

              {/* Transactions Tab */}
              {activeTab === 'payments' && (
                <>
                  <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                    <h2 className="mb-4 text-lg font-semibold text-foreground">Payment Methods</h2>
                    <PaymentMethodsChart data={paymentMethodsData} height={300} />
                  </div>
                </>
              )}

              {/* Staff & Operations Tab */}
              {activeTab === 'staff' && (
                <>
                  <div className="grid gap-6 lg:grid-cols-2">
                    <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                      <h2 className="mb-4 text-lg font-semibold text-foreground">Staff Performance</h2>
                      <StaffPerformanceChart data={staffPerformanceData} height={280} />
                    </div>

                    <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                      <h2 className="mb-4 text-lg font-semibold text-foreground">Table Management</h2>
                      <TableStatusSection tables={tableStatuses} />
                    </div>
                  </div>

                  <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                    <h2 className="mb-4 text-lg font-semibold text-foreground">Notifications</h2>
                    <Notifications notifications={notifications} />
                  </div>
                </>
              )}

              {/* Inventory & Alerts Tab */}
              {activeTab === 'inventory' && (
                <>
                  <div className="grid gap-6 lg:grid-cols-2">
                    <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                      <InventoryAlerts items={inventoryItems} />
                    </div>

                    <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                      <h2 className="mb-4 text-lg font-semibold text-foreground">Notifications</h2>
                      <Notifications notifications={notifications} />
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}


export interface DashboardMetrics {
  todayRevenue: number;
  todayOrders: number;
  activeCustomers: number;
  tableOccupancy: number;
  revenueGrowth: number;
  orderGrowth: number;
}

export interface ChartData {
  name: string;
  value: number;
  [key: string]: string | number;
}

export interface RevenueData {
  time: string;
  revenue: number;
  target: number;
}

export interface OrderData {
  time: string;
  orders: number;
  pending: number;
}

export interface TableStatus {
  id: string;
  name: string;
  status: 'available' | 'occupied' | 'reserved' | 'maintenance';
  guests?: number;
  orderedAt?: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  minLevel: number;
  maxLevel: number;
  category: string;
  status: 'good' | 'low' | 'critical';
}

export interface Notification {
  id: string;
  type: 'alert' | 'info' | 'warning' | 'success';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export interface TopDish {
  id: string;
  name: string;
  orders: number;
  revenue: number;
  rating: number;
}

export const dashboardMetrics: DashboardMetrics = {
  todayRevenue: 8240,
  todayOrders: 142,
  activeCustomers: 67,
  tableOccupancy: 78,
  revenueGrowth: 12.5,
  orderGrowth: 8.3,
};

export const revenueChartData: RevenueData[] = [
  { time: '12:00 AM', revenue: 420, target: 500 },
  { time: '4:00 AM', revenue: 380, target: 500 },
  { time: '8:00 AM', revenue: 890, target: 1000 },
  { time: '12:00 PM', revenue: 2100, target: 2000 },
  { time: '4:00 PM', revenue: 2390, target: 2200 },
  { time: '8:00 PM', revenue: 2490, target: 2400 },
];

export const orderChartData: OrderData[] = [
  { time: '12:00 AM', orders: 8, pending: 2 },
  { time: '4:00 AM', orders: 5, pending: 1 },
  { time: '8:00 AM', orders: 18, pending: 4 },
  { time: '12:00 PM', orders: 42, pending: 8 },
  { time: '4:00 PM', orders: 35, pending: 6 },
  { time: '8:00 PM', orders: 40, pending: 5 },
];

export const tableStatuses: TableStatus[] = [
  { id: 'T01', name: 'Table 1', status: 'occupied', guests: 4, orderedAt: '19:30' },
  { id: 'T02', name: 'Table 2', status: 'occupied', guests: 2, orderedAt: '19:45' },
  { id: 'T03', name: 'Table 3', status: 'available' },
  { id: 'T04', name: 'Table 4', status: 'reserved' },
  { id: 'T05', name: 'Table 5', status: 'occupied', guests: 6, orderedAt: '19:00' },
  { id: 'T06', name: 'Table 6', status: 'available' },
  { id: 'T07', name: 'Table 7', status: 'occupied', guests: 3, orderedAt: '20:00' },
  { id: 'T08', name: 'Table 8', status: 'maintenance' },
];

export const inventoryItems: InventoryItem[] = [
  { id: 'INV001', name: 'Tomatoes', quantity: 45, unit: 'kg', minLevel: 20, maxLevel: 100, category: 'Produce', status: 'good' },
  { id: 'INV002', name: 'Olive Oil', quantity: 8, unit: 'L', minLevel: 10, maxLevel: 50, category: 'Oils', status: 'low' },
  { id: 'INV003', name: 'Fresh Mozzarella', quantity: 3, unit: 'kg', minLevel: 5, maxLevel: 25, category: 'Dairy', status: 'critical' },
  { id: 'INV004', name: 'Basil', quantity: 12, unit: 'kg', minLevel: 5, maxLevel: 20, category: 'Herbs', status: 'good' },
  { id: 'INV005', name: 'Pasta (Penne)', quantity: 25, unit: 'kg', minLevel: 15, maxLevel: 60, category: 'Pasta', status: 'good' },
  { id: 'INV006', name: 'Garlic', quantity: 2, unit: 'kg', minLevel: 5, maxLevel: 15, category: 'Produce', status: 'critical' },
];

export const notifications: Notification[] = [
  { id: '1', type: 'critical', title: 'Low Inventory Alert', message: 'Fresh Mozzarella stock below minimum level', timestamp: '20:45', read: false },
  { id: '2', type: 'alert', title: 'Table Ready for Checkout', message: 'Table 2 has been sitting for 45 minutes', timestamp: '20:35', read: false },
  { id: '3', type: 'warning', title: 'Order Delay', message: 'Kitchen running 10 minutes behind on order #142', timestamp: '20:25', read: true },
  { id: '4', type: 'success', title: 'Order Complete', message: 'Order #141 has been delivered to Table 1', timestamp: '20:15', read: true },
  { id: '5', type: 'info', title: 'Reservation Confirmed', message: 'Party of 8 confirmed for 21:30 at Table 5', timestamp: '20:05', read: true },
];

export const topDishes: TopDish[] = [
  { id: 'D001', name: 'Margherita Pizza', orders: 28, revenue: 840, rating: 4.8 },
  { id: 'D002', name: 'Spaghetti Carbonara', orders: 24, revenue: 720, rating: 4.9 },
  { id: 'D003', name: 'Risotto ai Funghi', orders: 18, revenue: 540, rating: 4.7 },
  { id: 'D004', name: 'Osso Buco', orders: 16, revenue: 640, rating: 4.6 },
  { id: 'D005', name: 'Tiramisu', orders: 35, revenue: 420, rating: 4.9 },
];

export const hourlyTrend: ChartData[] = [
  { name: 'Lunch', value: 2100, fill: 'oklch(0.569 0.176 11.056)' },
  { name: 'Afternoon', value: 890, fill: 'oklch(0.563 0.131 142.495)' },
  { name: 'Dinner', value: 5350, fill: 'oklch(0.865 0.106 70.08)' },
];

export const categoryDistribution: ChartData[] = [
  { name: 'Food', value: 65, fill: 'oklch(0.569 0.176 11.056)' },
  { name: 'Beverages', value: 25, fill: 'oklch(0.563 0.131 142.495)' },
  { name: 'Desserts', value: 10, fill: 'oklch(0.865 0.106 70.08)' },
];

export const hourlySalesData = [
  { time: '12:00 AM', sales: 420, target: 500, orders: 8 },
  { time: '4:00 AM', sales: 380, target: 500, orders: 5 },
  { time: '8:00 AM', sales: 890, target: 1000, orders: 18 },
  { time: '12:00 PM', sales: 2100, target: 2000, orders: 42 },
  { time: '4:00 PM', sales: 2390, target: 2200, orders: 35 },
  { time: '8:00 PM', sales: 2490, target: 2400, orders: 40 },
];

export const customerTrafficData = [
  { time: '12:00 AM', customers: 12, avgSpend: 35 },
  { time: '4:00 AM', customers: 8, avgSpend: 45 },
  { time: '8:00 AM', customers: 28, avgSpend: 32 },
  { time: '12:00 PM', customers: 65, avgSpend: 32 },
  { time: '4:00 PM', customers: 52, avgSpend: 46 },
  { time: '8:00 PM', customers: 74, avgSpend: 62 },
];

export const paymentMethodsData = [
  { name: 'Card', value: 4200, color: 'oklch(0.569 0.176 11.056)' },
  { name: 'Cash', value: 2800, color: 'oklch(0.563 0.131 142.495)' },
  { name: 'Digital', value: 1240, color: 'oklch(0.865 0.106 70.08)' },
];

export const staffPerformanceData = [
  { name: 'John', ordersServed: 45, avgRating: 4.8, ordersCompleted: 43 },
  { name: 'Maria', ordersServed: 38, avgRating: 4.6, ordersCompleted: 37 },
  { name: 'Ahmed', ordersServed: 42, avgRating: 4.9, ordersCompleted: 41 },
  { name: 'Sophie', ordersServed: 35, avgRating: 4.5, ordersCompleted: 34 },
];

export const performanceMetricsData = [
  { label: 'Avg Order Value', value: '$42.50', change: 8.5, unit: 'USD' },
  { label: 'Repeat Customers', value: '35%', change: 12.3 },
  { label: 'Avg Wait Time', value: '12 min', change: -5.2 },
  { label: 'Order Accuracy', value: '98.5%', change: 2.1 },
  { label: 'Customer Satisfaction', value: '4.7/5', change: 3.8 },
  { label: 'Peak Hour Revenue', value: '$2,490', change: 15.2 },
];

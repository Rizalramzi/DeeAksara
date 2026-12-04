export type PaymentMethod = 'Tunai' | 'QRIS' | 'Transfer';
export type Period = 'Hari ini' | '7 hari' | '1 bulan' | 'Semua';

export type OrderLine = {
  key: string;
  menuId: string;
  name: string;
  option?: string;
  variant?: string;
  price: number;
  quantity: number;
};

export type Sale = {
  id: string;
  createdAt: string;
  branch: string;
  cashierName?: string;
  customerName?: string;
  items: OrderLine[];
  total: number;
  paymentMethod: PaymentMethod;
  paid: number;
  change: number;
};

type ItemSale = {
  name: string;
  quantity: number;
  revenue: number;
};

export const SALES_PERIODS: Period[] = ['Hari ini', '7 hari', '1 bulan', 'Semua'];

export const isSale = (value: unknown): value is Sale => {
  if (!value || typeof value !== 'object') return false;
  const sale = value as Partial<Sale>;
  return typeof sale.id === 'string'
    && typeof sale.createdAt === 'string'
    && typeof sale.branch === 'string'
    && typeof sale.total === 'number'
    && Array.isArray(sale.items)
    && sale.items.every((item) => item && typeof item.name === 'string' && typeof item.price === 'number' && typeof item.quantity === 'number');
};

function isInPeriod(sale: Sale, period: Period, now: Date) {
  if (period === 'Semua') return true;
  const date = new Date(sale.createdAt);
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  if (period === 'Hari ini') return date >= start && date <= now;
  if (period === '7 hari') start.setDate(start.getDate() - 6);
  if (period === '1 bulan') start.setMonth(start.getMonth() - 1);
  return date >= start && date <= now;
}

export function summarizeSales(sales: Sale[], period: Period, branch: string, now: Date) {
  const periodSales: Sale[] = [];
  const itemSalesMap = new Map<string, ItemSale>();
  const chartDays = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(now);
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() - (6 - index));
    return { date, revenue: 0 };
  });
  const chartDaysByDate = new Map(chartDays.map((day) => [day.date.toDateString(), day]));
  let revenue = 0;
  let soldItems = 0;

  for (const sale of sales) {
    if (branch !== 'Semua cabang' && sale.branch !== branch) continue;

    const date = new Date(sale.createdAt);
    if (isInPeriod(sale, period, now)) {
      periodSales.push(sale);
      revenue += sale.total;
      for (const item of sale.items) {
        soldItems += item.quantity;
        const variation = item.option ?? item.variant;
        const key = `${item.menuId}:${variation ?? ''}`;
        const current = itemSalesMap.get(key) ?? {
          name: variation ? `${item.name} · ${variation}` : item.name,
          quantity: 0,
          revenue: 0,
        };
        current.quantity += item.quantity;
        current.revenue += item.price * item.quantity;
        itemSalesMap.set(key, current);
      }
    }

    const chartDay = chartDaysByDate.get(date.toDateString());
    if (chartDay) chartDay.revenue += sale.total;
  }

  const itemSales = Array.from(itemSalesMap.values()).sort((left, right) =>
    right.quantity - left.quantity || right.revenue - left.revenue
  );
  const topItemSales = itemSales.slice(0, 10);

  return {
    periodSales,
    revenue,
    soldItems,
    averageOrder: periodSales.length ? Math.round(revenue / periodSales.length) : 0,
    chartDays,
    maxChartRevenue: Math.max(...chartDays.map((day) => day.revenue), 1),
    itemSales,
    topItemSales,
    maxItemQuantity: Math.max(...topItemSales.map((item) => item.quantity), 1),
  };
}

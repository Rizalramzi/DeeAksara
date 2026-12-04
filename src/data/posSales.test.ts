import assert from 'node:assert/strict';
import test from 'node:test';
import { summarizeSales } from './posSales';
import type { Sale } from './posSales';

const now = new Date(2026, 11, 5, 18);

const makeSale = (
  id: string,
  createdAt: Date,
  branch: string,
  items: Sale['items'],
  total: number,
): Sale => ({
  id,
  createdAt: createdAt.toISOString(),
  branch,
  items,
  total,
  paymentMethod: 'Tunai',
  paid: total,
  change: 0,
});

test('summarizeSales filters by date and branch and totals each item variation', () => {
  const today = new Date(2026, 11, 5, 10);
  const yesterday = new Date(2026, 11, 4, 10);
  const sales = [
    makeSale('today-kopi', today, 'Ketintang', [
      { key: 'kopi-es', menuId: 'm-28', name: 'Kopi Aren', option: 'Es', price: 20000, quantity: 2 },
    ], 40000),
    makeSale('today-other-branch', today, 'Pandugo', [
      { key: 'teh', menuId: 'm-52', name: 'Teh', option: 'Es', price: 8000, quantity: 1 },
    ], 8000),
    makeSale('yesterday-kopi', yesterday, 'Ketintang', [
      { key: 'kopi-es', menuId: 'm-28', name: 'Kopi Aren', option: 'Es', price: 20000, quantity: 1 },
    ], 20000),
  ];

  const result = summarizeSales(sales, 'Hari ini', 'Ketintang', now);

  assert.deepEqual(result.periodSales.map((sale) => sale.id), ['today-kopi']);
  assert.equal(result.revenue, 40000);
  assert.equal(result.soldItems, 2);
  assert.equal(result.averageOrder, 40000);
  assert.deepEqual(result.itemSales, [{ name: 'Kopi Aren · Es', quantity: 2, revenue: 40000 }]);
});

test('summarizeSales returns zero-safe chart values when there are no sales', () => {
  const result = summarizeSales([], '7 hari', 'Semua cabang', now);

  assert.equal(result.revenue, 0);
  assert.equal(result.averageOrder, 0);
  assert.equal(result.maxChartRevenue, 1);
  assert.equal(result.maxItemQuantity, 1);
  assert.equal(result.chartDays.length, 7);
});

test('summarizeSales includes the start of the seven-day window and builds daily chart totals', () => {
  const firstDay = new Date(2026, 10, 29, 12);
  const outsideWindow = new Date(2026, 10, 28, 12);
  const sales = [
    makeSale('first-day', firstDay, 'Ketintang', [], 25000),
    makeSale('outside-window', outsideWindow, 'Ketintang', [], 50000),
  ];

  const result = summarizeSales(sales, '7 hari', 'Semua cabang', now);

  assert.deepEqual(result.periodSales.map((sale) => sale.id), ['first-day']);
  assert.equal(result.revenue, 25000);
  assert.equal(result.chartDays[0].revenue, 25000);
  assert.equal(result.chartDays.reduce((sum, day) => sum + day.revenue, 0), 25000);
});

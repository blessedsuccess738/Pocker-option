import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
};

export const generateRandomData = (points: number = 50) => {
  let data = [];
  let price = 100;
  for (let i = 0; i < points; i++) {
    const change = (Math.random() - 0.5) * 2;
    price += change;
    data.push({
      time: i,
      price: price,
      open: price - Math.random(),
      close: price + Math.random(),
      high: price + Math.random() + 0.5,
      low: price - Math.random() - 0.5,
    });
  }
  return data;
};

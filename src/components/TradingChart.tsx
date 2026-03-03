import React, { useEffect, useState } from 'react';
import { Area, AreaChart, ResponsiveContainer, YAxis, Tooltip } from 'recharts';
import { generateRandomData } from '../utils';

export const TradingChart = () => {
  const [data, setData] = useState(generateRandomData(50));

  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => {
        const lastPrice = prev[prev.length - 1].price;
        const newPrice = lastPrice + (Math.random() - 0.5) * 2;
        const newPoint = {
          time: prev.length,
          price: newPrice,
          open: newPrice - Math.random(),
          close: newPrice + Math.random(),
          high: newPrice + Math.random() + 0.5,
          low: newPrice - Math.random() - 0.5,
        };
        return [...prev.slice(1), newPoint];
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <Tooltip 
            contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#fff' }}
            itemStyle={{ color: '#10b981' }}
          />
          <YAxis 
            domain={['auto', 'auto']} 
            hide 
          />
          <Area 
            type="monotone" 
            dataKey="price" 
            stroke="#10b981" 
            strokeWidth={2}
            fillOpacity={1} 
            fill="url(#colorPrice)" 
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

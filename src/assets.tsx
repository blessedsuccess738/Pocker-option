import React from 'react';
import { US, EU, GB, JP, CH, AU, CA, NZ, CN } from 'country-flag-icons/react/3x2';
import { Bitcoin, CircleDollarSign } from 'lucide-react';

export const getAssetIcon = (pair: string) => {
  const p = pair.toUpperCase();
  
  if (p.includes('USD')) return <div className="w-5 h-5 rounded-full overflow-hidden"><US /></div>;
  if (p.includes('EUR')) return <div className="w-5 h-5 rounded-full overflow-hidden"><EU /></div>;
  if (p.includes('GBP')) return <div className="w-5 h-5 rounded-full overflow-hidden"><GB /></div>;
  if (p.includes('JPY')) return <div className="w-5 h-5 rounded-full overflow-hidden"><JP /></div>;
  if (p.includes('CHF')) return <div className="w-5 h-5 rounded-full overflow-hidden"><CH /></div>;
  if (p.includes('AUD')) return <div className="w-5 h-5 rounded-full overflow-hidden"><AU /></div>;
  if (p.includes('CAD')) return <div className="w-5 h-5 rounded-full overflow-hidden"><CA /></div>;
  if (p.includes('NZD')) return <div className="w-5 h-5 rounded-full overflow-hidden"><NZ /></div>;
  if (p.includes('CNY')) return <div className="w-5 h-5 rounded-full overflow-hidden"><CN /></div>;
  
  if (p.includes('BTC')) return <Bitcoin className="w-5 h-5 text-orange-500" />;
  if (p.includes('ETH')) return <div className="w-5 h-5 rounded-full bg-slate-700 flex items-center justify-center text-[10px] font-bold text-white">Ξ</div>;
  if (p.includes('LTC')) return <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-[10px] font-bold text-white">Ł</div>;
  if (p.includes('XRP')) return <div className="w-5 h-5 rounded-full bg-black flex items-center justify-center text-[10px] font-bold text-white">X</div>;
  if (p.includes('SOL')) return <div className="w-5 h-5 rounded-full bg-purple-500 flex items-center justify-center text-[10px] font-bold text-white">S</div>;
  if (p.includes('DOGE')) return <div className="w-5 h-5 rounded-full bg-yellow-500 flex items-center justify-center text-[10px] font-bold text-white">Ð</div>;
  
  if (p.includes('META')) return <div className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center text-[10px] font-bold text-white">∞</div>;
  
  return <CircleDollarSign className="w-5 h-5 text-emerald-500" />;
};

export const getPayoutPercentage = (pair: string) => {
  // Simulate dynamic payout percentages similar to Pocket Option
  // OTC pairs usually have higher payouts (92%)
  // Major pairs fluctuate between 70-88%
  
  if (pair.includes('OTC')) return 92;
  
  const base = 80;
  // Deterministic "random" based on pair string length to keep it consistent per render but different per pair
  const variance = (pair.length % 10); 
  
  if (pair.includes('EUR/USD') || pair.includes('GBP/USD')) return 88;
  if (pair.includes('BTC')) return 85;
  
  return base + variance; // Returns between 80-89%
};

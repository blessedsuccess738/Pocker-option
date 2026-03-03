import React, { useState, useEffect } from 'react';
import { useUserStore, useSettingsStore } from '../store';
import { TradingChart } from '../components/TradingChart';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Wallet, 
  Settings, 
  History, 
  TrendingUp, 
  TrendingDown, 
  Zap, 
  Activity,
  LogOut
} from 'lucide-react';
import { formatCurrency, cn } from '../utils';
import { useNavigate } from 'react-router-dom';

const TIMEFRAMES = ['3s', '5s', '10s', '1m', '5m', '15m', '30m', '1h'];
const PAIRS = ['EUR/USD', 'GBP/USD', 'USD/JPY', 'BTC/USD', 'ETH/USD'];

export const Dashboard = () => {
  const navigate = useNavigate();
  const { balance, accountType, logout, updateBalance } = useUserStore();
  const { autoTrade, toggleAutoTrade } = useSettingsStore();
  
  const [selectedPair, setSelectedPair] = useState('EUR/USD');
  const [selectedTimeframe, setSelectedTimeframe] = useState('1m');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [signal, setSignal] = useState<'BUY' | 'SELL' | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  const [profit, setProfit] = useState(0);

  // Animation for balance
  const [displayBalance, setDisplayBalance] = useState(0);

  useEffect(() => {
    const diff = balance - displayBalance;
    if (diff === 0) return;
    
    const step = diff / 20;
    const interval = setInterval(() => {
      setDisplayBalance(prev => {
        const next = prev + step;
        if ((step > 0 && next >= balance) || (step < 0 && next <= balance)) {
          clearInterval(interval);
          return balance;
        }
        return next;
      });
    }, 20);
    return () => clearInterval(interval);
  }, [balance]);

  const handleSignal = () => {
    setIsAnalyzing(true);
    setSignal(null);

    // Haptic feedback if available
    if (navigator.vibrate) navigator.vibrate(50);

    setTimeout(() => {
      setIsAnalyzing(false);
      const newSignal = Math.random() > 0.5 ? 'BUY' : 'SELL';
      setSignal(newSignal);
      
      if (navigator.vibrate) navigator.vibrate([100, 50, 100]);

      // Auto trade logic simulation
      if (autoTrade) {
        setTimeout(() => {
          const win = Math.random() > 0.4; // 60% win rate simulation
          const amount = 100; // Fixed trade amount
          if (win) {
            updateBalance(amount * 0.85); // 85% payout
            setProfit(p => p + amount * 0.85);
          } else {
            updateBalance(-amount);
            setProfit(p => p - amount);
          }
        }, 2000);
      }
    }, 2000);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-black text-white pb-24 relative overflow-hidden">
      {/* Dynamic Background */}
      <div className={cn(
        "absolute inset-0 transition-colors duration-1000 opacity-20 pointer-events-none",
        signal === 'BUY' ? "bg-emerald-900" : signal === 'SELL' ? "bg-red-900" : "bg-transparent"
      )} />

      {/* Header */}
      <header className="px-4 py-4 flex justify-between items-center bg-slate-900/50 backdrop-blur-md sticky top-0 z-50 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center border border-emerald-500/20">
            <Wallet className="w-5 h-5 text-emerald-500" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">{accountType} ACCOUNT</p>
            <h2 className="text-xl font-bold font-mono tracking-tight">
              {formatCurrency(displayBalance)}
            </h2>
          </div>
        </div>
        <div className="flex gap-2">
           <button onClick={() => setShowHistory(!showHistory)} className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors">
            <History className="w-5 h-5 text-slate-400" />
          </button>
          <button onClick={handleLogout} className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors">
            <LogOut className="w-5 h-5 text-slate-400" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-4 space-y-4">
        {/* Controls */}
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          <select 
            value={selectedPair}
            onChange={(e) => setSelectedPair(e.target.value)}
            className="bg-slate-800 text-white px-4 py-2 rounded-lg border border-white/10 outline-none focus:border-emerald-500"
          >
            {PAIRS.map(pair => <option key={pair} value={pair}>{pair}</option>)}
          </select>
          
          <div className="flex bg-slate-800 rounded-lg p-1 border border-white/10">
            {TIMEFRAMES.slice(0, 4).map(tf => (
              <button
                key={tf}
                onClick={() => setSelectedTimeframe(tf)}
                className={cn(
                  "px-3 py-1 rounded-md text-xs font-medium transition-all",
                  selectedTimeframe === tf ? "bg-emerald-500 text-white shadow-lg" : "text-slate-400 hover:text-white"
                )}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>

        {/* Chart */}
        <Card className="p-0 overflow-hidden border-white/5 bg-slate-900/50 h-[350px] relative">
          <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
            <span className="text-xs font-bold bg-slate-800 px-2 py-1 rounded text-slate-300">{selectedPair}</span>
            <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
              <Activity className="w-3 h-3" /> Live
            </span>
          </div>
          <TradingChart />
          
          {/* Signal Overlay */}
          <AnimatePresence>
            {isAnalyzing && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center z-20"
              >
                <div className="w-16 h-16 border-4 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin mb-4" />
                <p className="text-emerald-400 font-mono animate-pulse">ANALYZING MARKET...</p>
                <div className="mt-2 text-xs text-slate-500 space-y-1 text-center">
                  <p>Scanning Trend...</p>
                  <p>Checking Momentum...</p>
                  <p>Verifying Support...</p>
                </div>
              </motion.div>
            )}

            {signal && !isAnalyzing && (
              <motion.div 
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none"
              >
                <div className={cn(
                  "px-12 py-8 rounded-3xl border-4 shadow-[0_0_100px_rgba(0,0,0,0.5)] backdrop-blur-md flex flex-col items-center",
                  signal === 'BUY' 
                    ? "bg-emerald-500/20 border-emerald-500 text-emerald-400" 
                    : "bg-red-500/20 border-red-500 text-red-400"
                )}>
                  {signal === 'BUY' ? <TrendingUp className="w-24 h-24 mb-4" /> : <TrendingDown className="w-24 h-24 mb-4" />}
                  <h2 className="text-6xl font-black tracking-tighter">{signal}</h2>
                  <p className="text-sm font-mono mt-2 opacity-80">CONFIDENCE: HIGH</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>

        {/* Stats Row */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-900/50 p-4 rounded-2xl border border-white/5">
            <p className="text-xs text-slate-500 mb-1">SESSION PROFIT</p>
            <p className={cn("text-xl font-mono font-bold", profit >= 0 ? "text-emerald-400" : "text-red-400")}>
              {profit >= 0 ? '+' : ''}{formatCurrency(profit)}
            </p>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-2xl border border-white/5 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500 mb-1">AUTO TRADE</p>
              <p className={cn("text-sm font-bold", autoTrade ? "text-emerald-400" : "text-slate-400")}>
                {autoTrade ? 'ACTIVE' : 'DISABLED'}
              </p>
            </div>
            <button 
              onClick={toggleAutoTrade}
              className={cn(
                "w-12 h-7 rounded-full transition-colors relative",
                autoTrade ? "bg-emerald-500" : "bg-slate-700"
              )}
            >
              <div className={cn(
                "absolute top-1 w-5 h-5 bg-white rounded-full transition-all shadow-sm",
                autoTrade ? "left-6" : "left-1"
              )} />
            </button>
          </div>
        </div>

        {/* Main Action Button */}
        <div className="fixed bottom-6 left-4 right-4 z-40">
          <Button 
            onClick={handleSignal}
            disabled={isAnalyzing}
            className={cn(
              "w-full py-6 text-xl font-black tracking-widest shadow-2xl overflow-hidden group",
              isAnalyzing ? "bg-slate-800 text-slate-500" : "bg-gradient-to-r from-emerald-600 to-emerald-400 hover:from-emerald-500 hover:to-emerald-300"
            )}
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <div className="relative flex items-center justify-center gap-3">
              <Zap className={cn("w-6 h-6", isAnalyzing && "animate-pulse")} />
              {isAnalyzing ? 'SCANNING...' : 'GET SIGNAL'}
            </div>
          </Button>
        </div>
      </main>

      {/* History Panel (Slide Up) */}
      <AnimatePresence>
        {showHistory && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            className="fixed inset-x-0 bottom-0 h-[60vh] bg-slate-900 border-t border-white/10 rounded-t-3xl z-50 p-6 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]"
          >
            <div className="w-12 h-1 bg-slate-700 rounded-full mx-auto mb-6" onClick={() => setShowHistory(false)} />
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <History className="w-5 h-5" /> Trade History
            </h3>
            <div className="space-y-3 overflow-y-auto h-full pb-20">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-slate-800/50 rounded-xl border border-white/5">
                  <div className="flex items-center gap-3">
                    <div className={cn("w-2 h-2 rounded-full", i % 2 === 0 ? "bg-emerald-500" : "bg-red-500")} />
                    <div>
                      <p className="text-sm font-bold text-white">EUR/USD</p>
                      <p className="text-xs text-slate-500">14:3{i} PM</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={cn("text-sm font-bold", i % 2 === 0 ? "text-emerald-400" : "text-red-400")}>
                      {i % 2 === 0 ? '+$85.00' : '-$100.00'}
                    </p>
                    <p className="text-xs text-slate-500">{i % 2 === 0 ? 'WIN' : 'LOSS'}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { useUserStore, useSettingsStore } from '../store';
import { TradingChart } from '../components/TradingChart';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Wallet, 
  History, 
  TrendingUp, 
  TrendingDown, 
  Zap, 
  Activity,
  LogOut,
  AlertTriangle,
  Clock,
  Briefcase,
  ChevronDown
} from 'lucide-react';
import { formatCurrency, cn } from '../utils';
import { useNavigate } from 'react-router-dom';
import { getAssetIcon, getPayoutPercentage } from '../assets';

const TIMEFRAMES = ['3s', '5s', '10s', '15s', '30s', '1m', '2m', '5m', '15m', '30m', '1h', '4h'];
const PAIRS = [
  // 1. Major Forex Pairs
  'EUR/USD', 'GBP/USD', 'USD/JPY', 'USD/CHF', 'AUD/USD', 'USD/CAD', 'NZD/USD',
  
  // 2. Minor & Cross Pairs
  'EUR/GBP', 'EUR/JPY', 'GBP/JPY', 'AUD/JPY', 'CAD/JPY', 'EUR/AUD', 'GBP/AUD',
  
  // 3. OTC Pairs
  'EUR/USD OTC', 'GBP/USD OTC', 'USD/JPY OTC', 'AUD/CAD OTC', 'NZD/CHF OTC', 'GOLD OTC',
  
  // 4. Cryptocurrencies
  'BTC/USD', 'ETH/USD', 'LTC/USD', 'XRP/USD', 'SOL/USD', 'DOGE/USD',
  
  // Selected Stocks
  'META'
];

export const Dashboard = () => {
  const navigate = useNavigate();
  const { balance, accountType, logout, updateBalance, isConnected, checkConnection } = useUserStore();
  const { autoTrade, toggleAutoTrade } = useSettingsStore();
  
  const [selectedPair, setSelectedPair] = useState('EUR/USD');
  const [selectedTimeframe, setSelectedTimeframe] = useState('1m');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [signal, setSignal] = useState<'BUY' | 'SELL' | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  const [profit, setProfit] = useState(0);
  const [lastTradeResult, setLastTradeResult] = useState<'WIN' | 'LOSS' | null>(null);
  const [isCheckingConnection, setIsCheckingConnection] = useState(true);
  const [isAssetDropdownOpen, setIsAssetDropdownOpen] = useState(false);

  // Animation for balance
  const [displayBalance, setDisplayBalance] = useState(balance);

  useEffect(() => {
    const verify = async () => {
      if (isConnected) {
        await checkConnection();
      }
      setIsCheckingConnection(false);
    };
    verify();
  }, [isConnected, checkConnection]);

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

  // Reset trade result animation after a delay
  useEffect(() => {
    if (lastTradeResult) {
      const timer = setTimeout(() => setLastTradeResult(null), 2000);
      return () => clearTimeout(timer);
    }
  }, [lastTradeResult]);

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
            setLastTradeResult('WIN');
          } else {
            updateBalance(-amount);
            setProfit(p => p - amount);
            setLastTradeResult('LOSS');
          }
        }, 2000);
      }
    }, 2000);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (isCheckingConnection) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 space-y-4">
        <div className="w-16 h-16 border-4 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin" />
        <div className="text-center">
          <h2 className="text-xl font-bold text-white">Syncing with Broker...</h2>
          <p className="text-sm text-slate-400">Verifying secure connection to Pocket Option</p>
        </div>
      </div>
    );
  }

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-6">
        <Card className="text-center border-red-500/50 bg-red-950/20">
          <AlertTriangle className="w-16 h-16 text-red-500 mx-auto mb-4 animate-pulse" />
          <h2 className="text-2xl font-bold text-white mb-2">Connection Lost</h2>
          <p className="text-slate-400 mb-6">You must be connected to Pocket Option to receive signals.</p>
          <Button onClick={() => navigate('/connect')} fullWidth variant="danger">
            Reconnect Now
          </Button>
        </Card>
      </div>
    );
  }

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
            <div className="relative">
              <h2 className={cn(
                "text-xl font-bold font-mono tracking-tight transition-colors duration-300",
                lastTradeResult === 'WIN' ? "text-emerald-400" : lastTradeResult === 'LOSS' ? "text-red-400" : "text-white"
              )}>
                {formatCurrency(displayBalance)}
              </h2>
              <AnimatePresence>
                {lastTradeResult && (
                  <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: -20 }}
                    exit={{ opacity: 0 }}
                    className={cn(
                      "absolute -right-12 top-0 text-xs font-bold",
                      lastTradeResult === 'WIN' ? "text-emerald-500" : "text-red-500"
                    )}
                  >
                    {lastTradeResult === 'WIN' ? '+$85' : '-$100'}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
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
        <div className="space-y-3">
          {/* Asset Selector */}
          <div className="relative z-50">
            <button 
              onClick={() => setIsAssetDropdownOpen(!isAssetDropdownOpen)}
              className="w-full bg-slate-800 text-white px-4 py-3 rounded-xl border border-white/10 flex items-center justify-between hover:bg-slate-700 transition-colors"
            >
              <div className="flex items-center gap-3">
                {getAssetIcon(selectedPair)}
                <div className="text-left">
                  <p className="text-sm font-bold">{selectedPair}</p>
                  <p className="text-xs text-emerald-400 font-mono">{getPayoutPercentage(selectedPair)}% Payout</p>
                </div>
              </div>
              <ChevronDown className={cn("w-4 h-4 text-slate-400 transition-transform", isAssetDropdownOpen && "rotate-180")} />
            </button>

            <AnimatePresence>
              {isAssetDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute top-full left-0 right-0 mt-2 bg-slate-900 border border-white/10 rounded-xl shadow-2xl max-h-[300px] overflow-y-auto no-scrollbar"
                >
                  {PAIRS.map(pair => (
                    <button
                      key={pair}
                      onClick={() => {
                        setSelectedPair(pair);
                        setIsAssetDropdownOpen(false);
                      }}
                      className="w-full px-4 py-3 flex items-center justify-between hover:bg-slate-800 transition-colors border-b border-white/5 last:border-0"
                    >
                      <div className="flex items-center gap-3">
                        {getAssetIcon(pair)}
                        <span className="text-sm font-medium text-white">{pair}</span>
                      </div>
                      <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded">
                        {getPayoutPercentage(pair)}%
                      </span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          {/* Timeframe Selector */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            <Clock className="w-4 h-4 text-slate-400 flex-shrink-0" />
            <div className="flex gap-2">
              {TIMEFRAMES.map(tf => (
                <motion.button
                  key={tf}
                  onClick={() => setSelectedTimeframe(tf)}
                  whileTap={{ scale: 0.95 }}
                  className={cn(
                    "px-4 py-2 rounded-lg text-xs font-bold transition-all border",
                    selectedTimeframe === tf 
                      ? "bg-emerald-500 border-emerald-500 text-white shadow-lg shadow-emerald-500/20" 
                      : "bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-500 hover:text-white"
                  )}
                >
                  {tf}
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {/* Chart */}
        <Card className="p-0 overflow-hidden border-white/5 bg-slate-900/50 h-[350px] relative">
          <div className="absolute top-4 left-4 z-10 flex items-center gap-2 pointer-events-none">
            <span className="text-xs font-bold bg-slate-800/80 backdrop-blur px-2 py-1 rounded text-slate-300">{selectedPair}</span>
            <span className="text-xs font-mono text-emerald-400 flex items-center gap-1 bg-slate-800/80 backdrop-blur px-2 py-1 rounded">
              <Activity className="w-3 h-3" /> Live Feed
            </span>
          </div>
          <TradingChart pair={selectedPair} />
          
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
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>

        {/* Stats Row */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-900/50 p-4 rounded-2xl border border-white/5">
            <p className="text-xs text-slate-500 mb-1">STATUS</p>
            <p className="text-sm font-bold text-emerald-400 flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              CONNECTED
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

        {/* DX & Chat Section */}
        <div className="grid grid-cols-1 gap-4">
          <Card className="bg-slate-900/50 border-white/5 p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Activity className="w-4 h-4 text-blue-500" />
                Market DX
              </h3>
              <span className="text-xs text-slate-500">Live Sentiment</span>
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-emerald-400">Buyers 68%</span>
                  <span className="text-red-400">Sellers 32%</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden flex">
                  <div className="w-[68%] bg-emerald-500" />
                  <div className="w-[32%] bg-red-500" />
                </div>
              </div>
              <div className="flex justify-between text-xs text-slate-400">
                <span>Vol: High</span>
                <span>Trend: Bullish</span>
              </div>
            </div>
          </Card>

          <Card className="bg-slate-900/50 border-white/5 p-4 h-[200px] flex flex-col">
            <div className="flex items-center justify-between mb-3 border-b border-white/5 pb-2">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full" />
                Traders Chat
              </h3>
              <span className="text-xs text-slate-500">1,240 Online</span>
            </div>
            <div className="flex-1 overflow-y-auto space-y-2 text-xs no-scrollbar">
              <div className="flex gap-2">
                <span className="font-bold text-blue-400">Alex_T:</span>
                <span className="text-slate-300">EURUSD flying! 🚀</span>
              </div>
              <div className="flex gap-2">
                <span className="font-bold text-emerald-400">ProTrader:</span>
                <span className="text-slate-300">Support held at 1.0850</span>
              </div>
              <div className="flex gap-2">
                <span className="font-bold text-purple-400">Sarah99:</span>
                <span className="text-slate-300">Just hit TP on Gold ✅</span>
              </div>
              <div className="flex gap-2">
                <span className="font-bold text-orange-400">Mike_D:</span>
                <span className="text-slate-300">Waiting for pullback...</span>
              </div>
            </div>
            <div className="mt-2 pt-2 border-t border-white/5">
              <input 
                type="text" 
                placeholder="Type a message..." 
                className="w-full bg-slate-800 text-white text-xs px-3 py-2 rounded-lg outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </Card>
        </div>

        {/* Main Action Button */}
        <div className="fixed bottom-6 left-4 right-4 z-40 space-y-3">
          <a 
            href="https://t.me/your_channel" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full py-3 bg-blue-500 hover:bg-blue-400 rounded-xl flex items-center justify-center gap-2 text-sm font-bold shadow-lg shadow-blue-500/20 transition-colors"
          >
            <Send className="w-4 h-4" /> Join VIP Telegram Channel
          </a>
          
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

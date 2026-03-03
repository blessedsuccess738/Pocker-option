import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../store';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { ArrowLeft, CreditCard, Wallet, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export const Deposit = () => {
  const navigate = useNavigate();
  const { updateBalance } = useUserStore();
  const [amount, setAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleDeposit = () => {
    if (!amount) return;
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      updateBalance(Number(amount));
      setIsProcessing(false);
      setSuccess(true);
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <header className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate('/dashboard')} className="p-2 rounded-full bg-slate-800 hover:bg-slate-700">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-bold">Deposit Funds</h1>
      </header>

      {success ? (
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex flex-col items-center justify-center py-12"
        >
          <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mb-6">
            <CheckCircle2 className="w-10 h-10 text-emerald-500" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Deposit Successful!</h2>
          <p className="text-slate-400">Funds have been added to your balance.</p>
        </motion.div>
      ) : (
        <div className="space-y-6">
          <Card className="bg-slate-900/50 border-white/5">
            <label className="block text-xs text-slate-400 mb-2">ENTER AMOUNT (USD)</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl font-bold text-slate-500">$</span>
              <input 
                type="number" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full bg-slate-800 text-white text-2xl font-bold pl-10 pr-4 py-4 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="1000"
              />
            </div>
          </Card>

          <div className="grid grid-cols-3 gap-3">
            {[100, 500, 1000, 2500, 5000, 10000].map(val => (
              <button
                key={val}
                onClick={() => setAmount(val.toString())}
                className="bg-slate-800 hover:bg-slate-700 py-3 rounded-xl font-medium text-sm transition-colors border border-white/5"
              >
                ${val}
              </button>
            ))}
          </div>

          <div className="space-y-3 mt-8">
            <p className="text-xs text-slate-500 font-bold mb-2">SELECT PAYMENT METHOD</p>
            <button className="w-full flex items-center justify-between p-4 bg-slate-800/50 border border-emerald-500/50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-500/10 rounded-full flex items-center justify-center">
                  <Wallet className="w-5 h-5 text-orange-500" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-sm">Crypto (USDT/BTC)</p>
                  <p className="text-xs text-slate-400">Instant • 0% Fee</p>
                </div>
              </div>
              <div className="w-4 h-4 rounded-full border-2 border-emerald-500 bg-emerald-500" />
            </button>
            
            <button className="w-full flex items-center justify-between p-4 bg-slate-800/50 border border-white/5 rounded-xl opacity-50 cursor-not-allowed">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-500/10 rounded-full flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-blue-500" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-sm">Bank Card</p>
                  <p className="text-xs text-slate-400">Maintenance</p>
                </div>
              </div>
            </button>
          </div>

          <Button 
            onClick={handleDeposit} 
            fullWidth 
            isLoading={isProcessing}
            className="mt-8 py-4 text-lg bg-emerald-600 hover:bg-emerald-500"
          >
            Confirm Deposit
          </Button>
        </div>
      )}
    </div>
  );
};

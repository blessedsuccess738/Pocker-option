import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../store';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { motion, AnimatePresence } from 'motion/react';
import { Link2, Shield, CheckCircle2, ExternalLink, Loader2 } from 'lucide-react';

export const Connect = () => {
  const navigate = useNavigate();
  const connectPocketOption = useUserStore((state) => state.connectPocketOption);
  const [step, setStep] = useState<'initial' | 'connecting' | 'verifying'>('initial');

  const handleConnect = () => {
    setStep('connecting');
    
    // Open Pocket Option in a new tab
    window.open('https://pocketoption.com/en/login', '_blank');

    // Simulate "listening" for the login
    setTimeout(() => {
      setStep('verifying');
      // Simulate token extraction delay
      setTimeout(() => {
        const mockToken = "enc_session_" + Math.random().toString(36).substr(2);
        connectPocketOption(mockToken, 10000, 'DEMO');
        navigate('/dashboard');
      }, 2500);
    }, 2000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-black relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-blue-600/10 rounded-full blur-[120px]" />
      </div>

      <Card className="w-full max-w-md relative z-10 text-center">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8"
        >
          <div className="w-20 h-20 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-blue-500/20">
            <Link2 className="w-10 h-10 text-blue-500" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Connect Broker</h2>
          <p className="text-slate-400">Link your Pocket Option account to start receiving signals.</p>
        </motion.div>

        <AnimatePresence mode="wait">
          {step === 'initial' && (
            <motion.div
              key="initial"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-4 mb-8"
            >
              <div className="flex items-center gap-3 p-4 bg-slate-800/50 rounded-xl border border-white/5">
                <Shield className="w-5 h-5 text-emerald-500" />
                <div className="text-left">
                  <h4 className="text-sm font-medium text-white">Secure Connection</h4>
                  <p className="text-xs text-slate-400">End-to-end encrypted session</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-slate-800/50 rounded-xl border border-white/5">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                <div className="text-left">
                  <h4 className="text-sm font-medium text-white">No Password Stored</h4>
                  <p className="text-xs text-slate-400">We only use temporary tokens</p>
                </div>
              </div>
              
              <Button 
                onClick={handleConnect} 
                fullWidth 
                className="bg-blue-600 hover:bg-blue-500 shadow-blue-600/20 mt-6"
              >
                Connect to Pocket Option <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
            </motion.div>
          )}

          {step === 'connecting' && (
            <motion.div
              key="connecting"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="py-8"
            >
              <Loader2 className="w-12 h-12 text-blue-500 animate-spin mx-auto mb-4" />
              <h3 className="text-lg font-bold text-white">Waiting for Login...</h3>
              <p className="text-sm text-slate-400 mt-2">Please log in to Pocket Option in the new tab.</p>
            </motion.div>
          )}

          {step === 'verifying' && (
            <motion.div
              key="verifying"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="py-8"
            >
              <div className="w-12 h-12 rounded-full border-4 border-emerald-500/30 border-t-emerald-500 animate-spin mx-auto mb-4" />
              <h3 className="text-lg font-bold text-white">Securely Syncing...</h3>
              <p className="text-sm text-slate-400 mt-2">Encrypting session token & retrieving balance.</p>
            </motion.div>
          )}
        </AnimatePresence>
        
        <p className="mt-4 text-xs text-slate-500">
          By connecting, you agree to our Terms of Service.
          <br/>This is a simulation environment.
        </p>
      </Card>
    </div>
  );
};

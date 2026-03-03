import React from 'react';
import { useUserStore } from '../store';
import { Card } from '../components/Card';
import { Users, DollarSign, Activity, ShieldAlert } from 'lucide-react';
import { formatCurrency } from '../utils';

export const Admin = () => {
  const { logout } = useUserStore();

  return (
    <div className="min-h-screen bg-slate-950 p-6 text-white">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <button onClick={logout} className="text-sm text-slate-400 hover:text-white">Logout</button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="bg-slate-900 border-slate-800">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-500/10 rounded-xl">
              <Users className="w-6 h-6 text-blue-500" />
            </div>
            <div>
              <p className="text-sm text-slate-400">Total Users</p>
              <p className="text-2xl font-bold">1,248</p>
            </div>
          </div>
        </Card>
        <Card className="bg-slate-900 border-slate-800">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-emerald-500/10 rounded-xl">
              <DollarSign className="w-6 h-6 text-emerald-500" />
            </div>
            <div>
              <p className="text-sm text-slate-400">System P/L</p>
              <p className="text-2xl font-bold text-emerald-500">+$124,500</p>
            </div>
          </div>
        </Card>
        <Card className="bg-slate-900 border-slate-800">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-purple-500/10 rounded-xl">
              <Activity className="w-6 h-6 text-purple-500" />
            </div>
            <div>
              <p className="text-sm text-slate-400">Signal Accuracy</p>
              <p className="text-2xl font-bold">87.4%</p>
            </div>
          </div>
        </Card>
      </div>

      <Card className="bg-slate-900 border-slate-800 mb-8">
        <div className="flex items-center gap-2 mb-4 text-amber-500">
          <ShieldAlert className="w-5 h-5" />
          <h3 className="font-bold">Security Status</h3>
        </div>
        <div className="space-y-2 text-sm text-slate-400">
          <p>• User Credentials: <span className="text-emerald-500">NOT ACCESSIBLE</span></p>
          <p>• Session Tokens: <span className="text-emerald-500">ENCRYPTED</span></p>
          <p>• Trading Access: <span className="text-emerald-500">RESTRICTED</span></p>
        </div>
      </Card>
    </div>
  );
};

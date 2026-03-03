import React, { useState } from 'react';
import { useUserStore } from '../store';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Users, TrendingUp, TrendingDown, Crown, ShieldAlert } from 'lucide-react';
import { formatCurrency, cn } from '../utils';
import { useNavigate } from 'react-router-dom';

// Mock database of users
const MOCK_USERS = [
  { id: '1', email: 'trader_john@gmail.com', profit: 1250, isVip: false, status: 'Active' },
  { id: '2', email: 'sarah.trading@yahoo.com', profit: -450, isVip: true, status: 'Active' },
  { id: '3', email: 'mike_pro_99@hotmail.com', profit: 5600, isVip: true, status: 'Active' },
  { id: '4', email: 'newbie_dave@gmail.com', profit: -120, isVip: false, status: 'Active' },
  { id: '5', email: 'crypto_king@proton.me', profit: 8900, isVip: true, status: 'Active' },
];

export const Admin = () => {
  const navigate = useNavigate();
  const { email } = useUserStore();
  const [users, setUsers] = useState(MOCK_USERS);

  // Security check
  if (email !== 'blessedsuccess738@gmail.com') {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-6">
        <Card className="text-center border-red-500/50 bg-red-950/20">
          <ShieldAlert className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Access Denied</h2>
          <p className="text-slate-400 mb-6">You do not have permission to view this area.</p>
          <Button onClick={() => navigate('/dashboard')} fullWidth variant="secondary">
            Return to Dashboard
          </Button>
        </Card>
      </div>
    );
  }

  const toggleVip = (id: string) => {
    setUsers(users.map(u => {
      if (u.id === id) {
        return { ...u, isVip: !u.isVip };
      }
      return u;
    }));
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 pb-24">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <ShieldAlert className="w-6 h-6 text-red-500" />
            Admin Panel
          </h1>
          <p className="text-slate-400 text-sm">Master Control View</p>
        </div>
        <Button onClick={() => navigate('/dashboard')} variant="secondary" className="text-xs">
          Back to App
        </Button>
      </header>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <Card className="bg-slate-900/50 border-white/5">
          <div className="flex items-center gap-3 mb-2">
            <Users className="w-5 h-5 text-blue-500" />
            <span className="text-slate-400 text-sm">Total Users</span>
          </div>
          <p className="text-2xl font-bold">1,248</p>
        </Card>
        <Card className="bg-slate-900/50 border-white/5">
          <div className="flex items-center gap-3 mb-2">
            <Crown className="w-5 h-5 text-yellow-500" />
            <span className="text-slate-400 text-sm">VIP Members</span>
          </div>
          <p className="text-2xl font-bold">342</p>
        </Card>
      </div>

      <h3 className="text-lg font-bold mb-4">User Database (Profit/Loss)</h3>
      <div className="space-y-3">
        {users.map(user => (
          <Card key={user.id} className="bg-slate-900/50 border-white/5 p-4 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <p className="font-bold text-sm">{user.email}</p>
                {user.isVip && <Crown className="w-3 h-3 text-yellow-500 fill-yellow-500" />}
              </div>
              <p className={cn(
                "text-xs font-mono font-bold flex items-center gap-1",
                user.profit >= 0 ? "text-emerald-400" : "text-red-400"
              )}>
                {user.profit >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {user.profit >= 0 ? '+' : ''}{formatCurrency(user.profit)}
              </p>
            </div>
            <Button 
              onClick={() => toggleVip(user.id)}
              variant={user.isVip ? "secondary" : "primary"}
              className="text-xs px-3 py-1 h-auto"
            >
              {user.isVip ? 'Revoke VIP' : 'Promote VIP'}
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
};

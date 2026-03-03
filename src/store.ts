import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type AccountType = 'DEMO' | 'REAL';

interface UserState {
  isAuthenticated: boolean;
  isConnected: boolean;
  userId: string | null;
  email: string | null;
  accountType: AccountType;
  balance: number;
  sessionToken: string | null; // Encrypted in real app
  isVip: boolean;
  login: (email: string, userId: string) => void;
  connectPocketOption: (token: string, balance: number, type: AccountType) => void;
  logout: () => void;
  updateBalance: (amount: number) => void;
  checkConnection: () => Promise<boolean>;
  setVipStatus: (status: boolean) => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      isConnected: false,
      userId: null,
      email: null,
      accountType: 'DEMO',
      balance: 0,
      sessionToken: null,
      isVip: false,
      login: (email, userId) => set({ isAuthenticated: true, email, userId, isVip: email === 'blessedsuccess738@gmail.com' }), // Admin gets VIP automatically for testing
      connectPocketOption: (token, balance, type) => 
        set({ isConnected: true, sessionToken: token, balance, accountType: type }),
      logout: () => set({ 
        isAuthenticated: false, 
        isConnected: false, 
        userId: null, 
        email: null, 
        sessionToken: null, 
        balance: 0,
        isVip: false
      }),
      updateBalance: (amount) => set((state) => ({ balance: state.balance + amount })),
      checkConnection: async () => {
        await new Promise(resolve => setTimeout(resolve, 1500));
        return get().isConnected;
      },
      setVipStatus: (status) => set({ isVip: status }),
    }),
    {
      name: 'mr-success-storage',
    }
  )
);

interface SettingsState {
  autoTrade: boolean;
  toggleAutoTrade: () => void;
  strategy: string;
  setStrategy: (strategy: string) => void;
  takeProfit: number;
  stopLoss: number;
  setTakeProfit: (amount: number) => void;
  setStopLoss: (amount: number) => void;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  autoTrade: false,
  toggleAutoTrade: () => set((state) => ({ autoTrade: !state.autoTrade })),
  strategy: 'RSI Reversal',
  setStrategy: (strategy) => set({ strategy }),
  takeProfit: 500,
  stopLoss: 200,
  setTakeProfit: (amount) => set({ takeProfit: amount }),
  setStopLoss: (amount) => set({ stopLoss: amount }),
}));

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
  login: (email: string, userId: string) => void;
  connectPocketOption: (token: string, balance: number, type: AccountType) => void;
  logout: () => void;
  updateBalance: (amount: number) => void;
  checkConnection: () => Promise<boolean>;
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
      login: (email, userId) => set({ isAuthenticated: true, email, userId }),
      connectPocketOption: (token, balance, type) => 
        set({ isConnected: true, sessionToken: token, balance, accountType: type }),
      logout: () => set({ 
        isAuthenticated: false, 
        isConnected: false, 
        userId: null, 
        email: null, 
        sessionToken: null, 
        balance: 0 
      }),
      updateBalance: (amount) => set((state) => ({ balance: state.balance + amount })),
      checkConnection: async () => {
        // Simulate server verification delay
        await new Promise(resolve => setTimeout(resolve, 1500));
        // Return current connection state
        return get().isConnected;
      },
    }),
    {
      name: 'mr-success-storage',
    }
  )
);

interface SettingsState {
  autoTrade: boolean;
  toggleAutoTrade: () => void;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  autoTrade: false,
  toggleAutoTrade: () => set((state) => ({ autoTrade: !state.autoTrade })),
}));

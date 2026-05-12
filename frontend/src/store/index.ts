import { create } from 'zustand';

interface GlobalState {
  portfolioValue: number;
  dailyPnl: number;
  activeAgentsCount: number;
  setPortfolioValue: (val: number) => void;
  setDailyPnl: (val: number) => void;
  setActiveAgentsCount: (val: number) => void;
}

export const useStore = create<GlobalState>((set) => ({
  portfolioValue: 1000000.0,
  dailyPnl: 4500.5,
  activeAgentsCount: 5,
  setPortfolioValue: (val) => set({ portfolioValue: val }),
  setDailyPnl: (val) => set({ dailyPnl: val }),
  setActiveAgentsCount: (val) => set({ activeAgentsCount: val }),
}));

interface Agent {
  id: string;
  name: string;
  status: 'active' | 'idle' | 'working';
  task: string;
  memory: string;
  tokens: number;
}

interface AppState {
  agents: Agent[];
  logs: any[];
  marketData: Record<string, any>;
  addLog: (log: any) => void;
  updateMarketData: (data: any) => void;
  updateAgent: (agentId: string, data: Partial<Agent>) => void;
}

export const useAppStore = create<AppState>((set) => ({
  agents: [
    { id: '1', name: 'Research Agent', status: 'idle', task: 'Waiting for market data', memory: '128MB', tokens: 0 },
    { id: '2', name: 'Risk Agent', status: 'idle', task: 'Idle', memory: '64MB', tokens: 0 },
    { id: '3', name: 'News Agent', status: 'idle', task: 'Idle', memory: '256MB', tokens: 0 },
    { id: '4', name: 'Execution Agent', status: 'idle', task: 'Idle', memory: '64MB', tokens: 0 },
    { id: '5', name: 'Backtest Agent', status: 'idle', task: 'Idle', memory: '512MB', tokens: 0 },
  ],
  logs: [],
  marketData: {},
  addLog: (log) => set((state) => ({ logs: [log, ...state.logs].slice(0, 100) })),
  updateMarketData: (data) => set((state) => ({
    marketData: { ...state.marketData, [data.symbol]: data }
  })),
  updateAgent: (agentId, data) => set((state) => ({
    agents: state.agents.map(a => a.id === agentId || a.name === data.name ? { ...a, ...data } : a)
  }))
}));

'use client';

import { useStore, useAppStore } from '@/store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';
import { Activity, DollarSign, BrainCircuit, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { TradingChart } from '@/components/charts/TradingChart';

const mockChartData = [
  { name: 'Jan', value: 4000 },
  { name: 'Feb', value: 3000 },
  { name: 'Mar', value: 5000 },
  { name: 'Apr', value: 4500 },
  { name: 'May', value: 6000 },
  { name: 'Jun', value: 5500 },
  { name: 'Jul', value: 7000 },
];

export default function DashboardPage() {
  const portfolioValue = useStore(state => state.portfolioValue);
  const dailyPnl = useStore(state => state.dailyPnl);
  const logs = useAppStore(state => state.logs);
  const marketData = useAppStore(state => state.marketData);

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-zinc-400 mt-1">Real-time overview of your AI Trading War Room.</p>
        </div>
        <div className="flex items-center space-x-2 bg-[var(--color-warroom-card)] px-4 py-2 rounded-full border border-[var(--color-warroom-border)]">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-sm font-medium text-green-500">System Online</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard title="Total Portfolio" value={`$${portfolioValue.toLocaleString()}`} icon={DollarSign} trend="+2.5%" />
        <MetricCard title="Daily PnL" value={`+$${dailyPnl.toLocaleString()}`} icon={TrendingUp} trend="+1.2%" isPositive />
        <MetricCard title="Active Agents" value="5" icon={BrainCircuit} />
        <MetricCard title="Live Signals" value="12" icon={Activity} />
      </div>

      <Card className="bg-[var(--color-warroom-card)] border-[var(--color-warroom-border)] mb-6">
        <CardHeader>
           <CardTitle>Market Overview (BTC/USD)</CardTitle>
        </CardHeader>
        <CardContent>
           <TradingChart data={[]} />
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="col-span-2 bg-[var(--color-warroom-card)] border-[var(--color-warroom-border)]">
          <CardHeader>
            <CardTitle>Portfolio Equity Curve</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockChartData}>
                <XAxis dataKey="name" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                <RechartsTooltip contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px' }} />
                <Line type="monotone" dataKey="value" stroke="var(--color-warroom-neon)" strokeWidth={3} dot={false} activeDot={{ r: 6, fill: 'var(--color-warroom-neon)' }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-[var(--color-warroom-card)] border-[var(--color-warroom-border)] flex flex-col">
          <CardHeader>
            <CardTitle>Live Activity Feed</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 overflow-hidden relative">
            <div className="absolute inset-0 overflow-y-auto px-6 pb-6 space-y-4 custom-scrollbar">
              {logs.slice(0, 10).map((log, i) => (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={i}
                  className="flex flex-col space-y-1 pb-3 border-b border-zinc-800/50 last:border-0"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[var(--color-warroom-neon)]">{log.agent_name || log.symbol || 'System'}</span>
                    <span className="text-[10px] text-zinc-500">{new Date(log.created_at || log.timestamp || Date.now()).toLocaleTimeString()}</span>
                  </div>
                  <p className="text-sm text-zinc-300">{log.message || log.reasoning || log.description || JSON.stringify(log)}</p>
                </motion.div>
              ))}
              {logs.length === 0 && (
                <p className="text-sm text-zinc-500 text-center mt-10">Waiting for live events...</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function MetricCard({ title, value, icon: Icon, trend, isPositive = true }: any) {
  return (
    <Card className="bg-[var(--color-warroom-card)] border-[var(--color-warroom-border)] relative overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <CardContent className="p-6">
        <div className="flex items-center justify-between space-x-2">
          <p className="text-sm font-medium text-zinc-400">{title}</p>
          <Icon className="w-4 h-4 text-zinc-500 group-hover:text-[var(--color-warroom-neon)] transition-colors" />
        </div>
        <div className="mt-4 flex items-baseline justify-between">
          <h2 className="text-3xl font-bold tracking-tight text-white">{value}</h2>
          {trend && (
            <span className={`text-sm font-medium ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
              {trend}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

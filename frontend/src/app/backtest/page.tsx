'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Play, Settings2, BarChart3, AlertCircle } from 'lucide-react';

export default function BacktestPage() {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any>(null);

  const runBacktest = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/backtest/run`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          strategy: 'SMA Crossover',
          params: { fast_period: 10, slow_period: 30 },
          symbol: 'BTC/USD',
          timeframe: '1h'
        })
      });
      const data = await res.json();
      setResults(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 space-y-8 min-h-screen">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Strategy Backtesting</h1>
        <p className="text-zinc-400 mt-1">Run historical simulations using the Backtrader engine.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="col-span-1 bg-[var(--color-warroom-card)] border-[var(--color-warroom-border)]">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Settings2 className="w-5 h-5 text-[var(--color-warroom-neon)]" />
              <span>Parameters</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Strategy</label>
              <select className="w-full bg-zinc-900 border border-zinc-800 rounded-md p-2 text-white outline-none focus:border-[var(--color-warroom-neon)]">
                <option>SMA Crossover</option>
                <option>EMA Crossover</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Asset</label>
              <select className="w-full bg-zinc-900 border border-zinc-800 rounded-md p-2 text-white outline-none focus:border-[var(--color-warroom-neon)]">
                <option>BTC/USD</option>
                <option>ETH/USD</option>
              </select>
            </div>

            <Button
              className="w-full bg-[var(--color-warroom-neon)] hover:bg-blue-600 text-white font-semibold py-6 shadow-[0_0_15px_var(--color-warroom-neon-glow)] transition-all"
              onClick={runBacktest}
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                  <span>Executing...</span>
                </span>
              ) : (
                <span className="flex items-center space-x-2">
                  <Play className="w-4 h-4" />
                  <span>Run Backtest</span>
                </span>
              )}
            </Button>
          </CardContent>
        </Card>

        <div className="col-span-2 space-y-6">
          {results ? (
            <>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <MetricBox label="Net Profit" value={`$${results.metrics.net_profit.toLocaleString()}`} positive={results.metrics.net_profit > 0} />
                <MetricBox label="Win Rate" value={`${results.metrics.win_rate}%`} />
                <MetricBox label="Sharpe Ratio" value={results.metrics.sharpe_ratio} />
                <MetricBox label="Max Drawdown" value={`${results.metrics.max_drawdown}%`} positive={false} />
              </div>

              <Card className="bg-[var(--color-warroom-card)] border-[var(--color-warroom-border)]">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BarChart3 className="w-5 h-5 text-[var(--color-warroom-neon)]" />
                    <span>Equity Curve</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="h-[400px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={results.equity_curve}>
                      <XAxis dataKey="date" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} domain={['auto', 'auto']} tickFormatter={(value) => `$${value}`} />
                      <Tooltip contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px' }} />
                      <Line type="monotone" dataKey="value" stroke="var(--color-warroom-accent)" strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </>
          ) : (
            <div className="h-full min-h-[400px] border border-dashed border-zinc-800 rounded-xl flex flex-col items-center justify-center text-zinc-500 bg-zinc-900/20">
              <AlertCircle className="w-12 h-12 mb-4 text-zinc-700" />
              <p>Configure parameters and run backtest to view results.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function MetricBox({ label, value, positive }: any) {
  return (
    <div className="bg-[var(--color-warroom-card)] border border-[var(--color-warroom-border)] p-4 rounded-xl flex flex-col items-center justify-center">
      <span className="text-xs text-zinc-500 uppercase tracking-wider mb-2">{label}</span>
      <span className={`text-xl font-bold ${positive === true ? 'text-green-500' : positive === false ? 'text-red-500' : 'text-white'}`}>
        {value}
      </span>
    </div>
  );
}

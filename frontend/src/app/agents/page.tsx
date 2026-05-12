'use client';

import { useAppStore } from '@/store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BrainCircuit, Cpu, HardDrive, Activity } from 'lucide-react';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';

export default function AgentsPage() {
  const agents = useAppStore(state => state.agents);

  return (
    <div className="p-8 space-y-8 min-h-screen">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">AI Agents War Room</h1>
        <p className="text-zinc-400 mt-1">Monitor autonomous agent activities, memory, and performance in real-time.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {agents.map((agent) => (
          <AgentCard key={agent.id} agent={agent} />
        ))}
      </div>
    </div>
  );
}

function AgentCard({ agent }: { agent: any }) {
  const isWorking = agent.status === 'working';

  return (
    <motion.div layout transition={{ duration: 0.2 }}>
      <Card className={`relative overflow-hidden border transition-all duration-300 bg-[var(--color-warroom-card)] ${isWorking ? 'border-[var(--color-warroom-neon)] shadow-[0_0_20px_var(--color-warroom-neon-glow)]' : 'border-[var(--color-warroom-border)]'}`}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-lg ${isWorking ? 'bg-[var(--color-warroom-neon)]/20' : 'bg-zinc-800'}`}>
                <BrainCircuit className={`w-5 h-5 ${isWorking ? 'text-[var(--color-warroom-neon)] animate-pulse' : 'text-zinc-400'}`} />
              </div>
              <h3 className="font-semibold text-lg text-white">{agent.name}</h3>
            </div>
            <Badge variant={isWorking ? 'default' : 'secondary'} className={isWorking ? 'bg-[var(--color-warroom-neon)] hover:bg-[var(--color-warroom-neon)]' : ''}>
              {isWorking ? 'Working' : 'Idle'}
            </Badge>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-xs text-zinc-500 font-medium mb-1 uppercase tracking-wider">Current Task</p>
              <p className="text-sm text-zinc-300 bg-zinc-900/50 p-3 rounded-md border border-zinc-800 font-mono h-12 flex items-center">
                {isWorking ? (
                   <span className="flex items-center">
                      <span className="w-2 h-2 rounded-full bg-[var(--color-warroom-neon)] animate-ping mr-2" />
                      {agent.task}
                   </span>
                ) : 'Awaiting instructions...'}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col space-y-1 bg-zinc-900/30 p-3 rounded-md">
                <div className="flex items-center space-x-2 text-zinc-500">
                  <HardDrive className="w-4 h-4" />
                  <span className="text-xs font-medium uppercase">Memory</span>
                </div>
                <span className="text-sm font-mono text-zinc-300">{agent.memory}</span>
              </div>

              <div className="flex flex-col space-y-1 bg-zinc-900/30 p-3 rounded-md">
                <div className="flex items-center space-x-2 text-zinc-500">
                  <Cpu className="w-4 h-4" />
                  <span className="text-xs font-medium uppercase">Tokens</span>
                </div>
                <span className="text-sm font-mono text-zinc-300">{agent.tokens.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Animated scanning line effect when working */}
        {isWorking && (
          <motion.div
            className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--color-warroom-neon)] to-transparent opacity-50"
            animate={{ y: [0, 300, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />
        )}
      </Card>
    </motion.div>
  );
}

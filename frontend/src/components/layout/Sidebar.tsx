'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, BrainCircuit, LineChart, Activity, Settings, Bell } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/agents', label: 'AI Agents', icon: BrainCircuit },
  { href: '/backtest', label: 'Backtest', icon: LineChart },
  { href: '/signals', label: 'Signals', icon: Activity },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r border-[var(--color-warroom-border)] bg-[var(--color-warroom-bg)] flex flex-col h-screen overflow-y-auto">
      <div className="p-6 flex items-center space-x-3 border-b border-[var(--color-warroom-border)]">
        <div className="w-8 h-8 rounded bg-gradient-to-tr from-[var(--color-warroom-neon)] to-[var(--color-warroom-accent)] flex items-center justify-center shadow-[0_0_15px_var(--color-warroom-neon-glow)]">
          <BrainCircuit className="w-5 h-5 text-white" />
        </div>
        <span className="font-bold text-lg tracking-wider text-white">WAR ROOM</span>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 group',
                isActive
                  ? 'bg-[var(--color-warroom-card)] text-white shadow-[inset_2px_0_0_var(--color-warroom-neon)]'
                  : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-white'
              )}
            >
              <Icon className={cn('w-5 h-5 transition-colors', isActive ? 'text-[var(--color-warroom-neon)]' : 'group-hover:text-white')} />
              <span className="font-medium text-sm">{item.label}</span>
              {isActive && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[var(--color-warroom-neon)] shadow-[0_0_8px_var(--color-warroom-neon)]" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[var(--color-warroom-border)]">
         <div className="flex items-center space-x-3 px-4 py-3 text-zinc-400 hover:text-white cursor-pointer transition-colors rounded-lg hover:bg-zinc-800/50">
            <Settings className="w-5 h-5" />
            <span className="font-medium text-sm">Settings</span>
         </div>
      </div>
    </aside>
  );
}

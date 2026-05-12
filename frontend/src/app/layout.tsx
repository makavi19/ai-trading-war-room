'use client';

import { Sidebar } from '@/components/layout/Sidebar';
import { useWebSocket } from '@/hooks/useWebSocket';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  useWebSocket(); // Initialize global WS connection

  return (
    <html lang="en" className="dark">
      <body className="flex h-screen bg-[var(--color-warroom-bg)] text-white font-sans antialiased overflow-hidden selection:bg-[var(--color-warroom-neon)] selection:text-white">
        <Sidebar />
        <main className="flex-1 overflow-y-auto relative">
           {children}
        </main>
      </body>
    </html>
  );
}

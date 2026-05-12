import { useEffect, useRef } from 'react';
import { useAppStore } from '@/store';

export const useWebSocket = () => {
  const ws = useRef<WebSocket | null>(null);
  const addLog = useAppStore(state => state.addLog);
  const updateMarketData = useAppStore(state => state.updateMarketData);
  const updateAgent = useAppStore(state => state.updateAgent);

  useEffect(() => {
    const wsUrl = process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:8000/ws';
    ws.current = new WebSocket(wsUrl);

    ws.current.onmessage = (event) => {
      try {
        const message = JSON.parse(event.data);
        if (message.type === 'agent_log') {
          addLog(message.data);
          updateAgent('', {
            name: message.data.agent_name,
            status: 'working',
            task: message.data.task,
            memory: message.data.memory_usage,
            tokens: message.data.token_usage
          });

          // Reset to idle after a few seconds
          setTimeout(() => {
            updateAgent('', { name: message.data.agent_name, status: 'idle' });
          }, 3000);
        } else if (message.type === 'market_update') {
          updateMarketData(message.data);
        } else if (message.type === 'signal') {
           addLog({ ...message.data, type: 'signal' });
        }
      } catch (err) {
        console.error('WebSocket Error:', err);
      }
    };

    return () => {
      if (ws.current) ws.current.close();
    };
  }, [addLog, updateMarketData, updateAgent]);

  return ws.current;
};

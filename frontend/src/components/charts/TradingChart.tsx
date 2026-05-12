'use client';

import { useEffect, useRef } from 'react';
import { createChart, ColorType } from 'lightweight-charts';

interface TradingChartProps {
  data: any[];
}

export function TradingChart({ data }: TradingChartProps) {
  const chartContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chartContainerRef.current) return;

    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: '#18181b' },
        textColor: '#d4d4d8',
      },
      grid: {
        vertLines: { color: '#27272a' },
        horzLines: { color: '#27272a' },
      },
      width: chartContainerRef.current.clientWidth,
      height: 400,
    });

    // @ts-ignore
    const candlestickSeries = chart.addCandlestickSeries({
      upColor: '#22c55e',
      downColor: '#ef4444',
      borderVisible: false,
      wickUpColor: '#22c55e',
      wickDownColor: '#ef4444',
    });

    if (data && data.length > 0) {
      candlestickSeries.setData(data);
    } else {
      // Mock Data if none provided
      candlestickSeries.setData([
        { time: '2023-01-01', open: 16500, high: 16600, low: 16400, close: 16550 },
        { time: '2023-01-02', open: 16550, high: 16800, low: 16500, close: 16750 },
        { time: '2023-01-03', open: 16750, high: 17000, low: 16700, close: 16900 },
        { time: '2023-01-04', open: 16900, high: 16950, low: 16500, close: 16600 },
        { time: '2023-01-05', open: 16600, high: 16800, low: 16550, close: 16700 },
      ]);
    }

    const handleResize = () => {
      if (chartContainerRef.current) {
        chart.applyOptions({ width: chartContainerRef.current.clientWidth });
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chart.remove();
    };
  }, [data]);

  return <div ref={chartContainerRef} className="w-full h-full min-h-[400px]" />;
}

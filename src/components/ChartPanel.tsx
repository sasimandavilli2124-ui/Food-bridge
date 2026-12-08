import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

interface ChartPanelProps {
  title: string;
  subtitle?: string;
  type: 'bar' | 'doughnut' | 'line';
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor?: string | string[];
    borderColor?: string | string[];
    borderWidth?: number;
    tension?: number;
  }[];
  darkMode: boolean;
}

export const ChartPanel: React.FC<ChartPanelProps> = ({
  title,
  subtitle,
  type,
  labels,
  datasets,
  darkMode,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartInstanceRef = useRef<Chart | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
    }

    const textColor = darkMode ? '#d4d4d8' : '#334155';
    const gridColor = darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.07)';

    chartInstanceRef.current = new Chart(canvas, {
      type,
      data: {
        labels,
        datasets,
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: type === 'doughnut' ? 'bottom' : 'top',
            labels: {
              color: textColor,
              boxWidth: 12,
              padding: 14,
              font: {
                family: "'DM Sans', system-ui, sans-serif",
                size: 12,
              },
            },
          },
          tooltip: {
            backgroundColor: darkMode ? '#18181b' : '#0f172a',
            titleColor: '#ffffff',
            bodyColor: '#e2e8f0',
            padding: 10,
            cornerRadius: 8,
          },
        },
        scales:
          type === 'doughnut'
            ? undefined
            : {
                x: {
                  ticks: { color: textColor, font: { size: 11 } },
                  grid: { display: false },
                },
                y: {
                  beginAtZero: true,
                  ticks: { color: textColor, font: { size: 11 } },
                  grid: { color: gridColor },
                },
              },
      },
    });

    return () => {
      chartInstanceRef.current?.destroy();
    };
  }, [type, labels, datasets, darkMode]);

  return (
    <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl p-5 flex flex-col">
      <div className="mb-4">
        <h3 className="text-base font-semibold text-slate-900 dark:text-zinc-50">
          {title}
        </h3>
        {subtitle && (
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
            {subtitle}
          </p>
        )}
      </div>
      <div className="relative h-64 w-full">
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
};

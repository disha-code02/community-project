import { useEffect, useRef } from 'react';
import Chart, { ChartConfiguration, ChartType } from 'chart.js/auto';

interface ChartCanvasProps<TType extends ChartType = ChartType> {
  config: ChartConfiguration<TType>;
  heightClass?: string;
  ariaLabel: string;
}

export function ChartCanvas<TType extends ChartType = ChartType>({
  config,
  heightClass = 'h-72',
  ariaLabel
}: ChartCanvasProps<TType>) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<Chart<TType> | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (chartRef.current) {
      chartRef.current.destroy();
    }

    Chart.defaults.font.family = '"DM Sans", "Noto Sans Kannada", system-ui, sans-serif';
    Chart.defaults.color = '#475569';

    chartRef.current = new Chart(canvas, config);

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
    };
  }, [config]);

  return (
    <div className={`relative w-full ${heightClass}`}>
      <canvas ref={canvasRef} aria-label={ariaLabel} role="img" />
    </div>
  );
}

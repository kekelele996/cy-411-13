import { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import { formatCarbon } from '../../utils/formatters';

interface TagEmissionItem {
  id: number;
  name: string;
  color: string;
  value: number;
}

const COLOR_MAP: Record<string, string> = {
  blue: '#1677ff',
  gold: '#faad14',
  green: '#52c41a',
  purple: '#722ed1',
  cyan: '#13c2c2',
  magenta: '#eb2f96',
  orange: '#fa8c16',
  red: '#f5222d',
  geekblue: '#2f54eb',
  lime: '#a0d911'
};

export function TagEmissionPie({ data }: { data: TagEmissionItem[] }) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    const chart = echarts.init(ref.current);

    const chartData = data.map((item) => ({
      value: item.value,
      name: item.name,
      itemStyle: { color: COLOR_MAP[item.color] || item.color }
    }));

    chart.setOption({
      tooltip: {
        trigger: 'item',
        formatter: (params: any) => `${params.name}<br/>${formatCarbon(params.value)} (${params.percent}%)`
      },
      legend: {
        orient: 'vertical',
        right: 10,
        top: 'center',
        textStyle: { fontSize: 12 }
      },
      series: [
        {
          name: '排放量',
          type: 'pie',
          radius: ['40%', '70%'],
          center: ['35%', '50%'],
          avoidLabelOverlap: false,
          itemStyle: {
            borderRadius: 6,
            borderColor: '#fff',
            borderWidth: 2
          },
          label: {
            show: false
          },
          emphasis: {
            label: {
              show: true,
              fontSize: 14,
              fontWeight: 'bold'
            }
          },
          labelLine: {
            show: false
          },
          data: chartData
        }
      ]
    });

    const resize = () => chart.resize();
    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('resize', resize);
      chart.dispose();
    };
  }, [data]);

  return <div className="chart-panel" ref={ref} style={{ height: 220 }} />;
}

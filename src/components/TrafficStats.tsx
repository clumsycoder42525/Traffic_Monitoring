import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  AreaElement,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const TrafficStats: React.FC = () => {
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(10, 10, 12, 0.9)',
        titleFont: { size: 14, weight: 'bold' as const },
        bodyFont: { size: 13 },
        padding: 12,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
      }
    },
    scales: {
      y: {
        grid: {
          color: 'rgba(255, 255, 255, 0.05)',
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.5)',
          font: { size: 11 }
        }
      },
      x: {
        grid: {
          display: false
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.5)',
          font: { size: 11 }
        }
      }
    }
  };

  const labels = ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '23:59'];
  
  const data = {
    labels,
    datasets: [
      {
        fill: true,
        label: 'Vehicle Flow',
        data: [400, 300, 1200, 950, 1400, 800, 500],
        borderColor: '#00f2ff',
        backgroundColor: 'rgba(0, 242, 255, 0.1)',
        tension: 0.4,
        pointRadius: 4,
        pointBackgroundColor: '#00f2ff',
      },
    ],
  };

  return (
    <div className="chart-wrapper">
      <Line options={options} data={data} />
      <style>{`
        .chart-wrapper {
          height: 250px;
          width: 100%;
          margin-top: 1rem;
        }
      `}</style>
    </div>
  );
};

export default TrafficStats;

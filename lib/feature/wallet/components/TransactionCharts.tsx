import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import { TopUserMetricDto, TransactionDto } from '@/lib/feature/wallet/dto/wallet.dto';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
);

interface TransactionChartsProps {
  topUsers: TopUserMetricDto[];
  transactions: TransactionDto[];
}

export default function TransactionCharts({
  topUsers,
  transactions,
}: TransactionChartsProps) {
  const barData = {
    labels: topUsers.map((u) => u.username),
    datasets: [
      {
        label: 'Total Transaction Volume (USDT)',
        data: topUsers.map((u) => u.totalVolume),
        backgroundColor: 'rgba(79, 70, 229, 0.85)',
        borderRadius: 6,
      },
      {
        label: 'Current Balance (USDT)',
        data: topUsers.map((u) => u.currentBalance),
        backgroundColor: 'rgba(16, 185, 129, 0.8)',
        borderRadius: 6,
      },
    ],
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  const depositTotal = transactions
    .filter((t) => t.type === 'DEPOSIT')
    .reduce((sum, t) => sum + t.amount, 0);

  const transferTotal = transactions
    .filter((t) => t.type === 'TRANSFER')
    .reduce((sum, t) => sum + t.amount, 0);

  const doughnutData = {
    labels: ['Deposits (USDT)', 'Transfers (USDT)'],
    datasets: [
      {
        data: [depositTotal, transferTotal],
        backgroundColor: ['rgba(16, 185, 129, 0.85)', 'rgba(99, 102, 241, 0.85)'],
        borderColor: ['#ffffff', '#ffffff'],
        borderWidth: 2,
      },
    ],
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
      },
    },
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <div className="mb-4">
          <h2 className="text-base font-semibold text-slate-900">
            Top Transacting Users by Volume
          </h2>
          <p className="text-xs text-slate-500">
            Comparison of total transaction volume vs current wallet balance
          </p>
        </div>
        <div className="h-72">
          {topUsers.length > 0 ? (
            <Bar data={barData} options={barOptions} />
          ) : (
            <div className="h-full flex items-center justify-center text-sm text-slate-400">
              No user transaction metrics available yet
            </div>
          )}
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <div className="mb-4">
          <h2 className="text-base font-semibold text-slate-900">
            Transaction Volume Breakdown
          </h2>
          <p className="text-xs text-slate-500">
            Distribution between Deposits and Transfers
          </p>
        </div>
        <div className="h-72 flex items-center justify-center">
          {depositTotal > 0 || transferTotal > 0 ? (
            <Doughnut data={doughnutData} options={doughnutOptions} />
          ) : (
            <div className="text-sm text-slate-400">
              No transaction volume data available
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
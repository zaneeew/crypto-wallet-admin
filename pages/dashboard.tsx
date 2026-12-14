import React, { useCallback, useEffect, useState } from 'react';
import Head from 'next/head';
import { Wallet, TrendingUp, Users, Activity } from 'lucide-react';
import AuthGuard from '@/lib/core/auth/AuthGuard';
import Navbar from '@/lib/core/components/Navbar';
import StatCard from '@/lib/core/components/StatCard';
import { useAuth } from '@/lib/core/context/AuthContext';
import { formatCurrency } from '@/lib/core/utils/formatters';
import {
  TopUserMetricDto,
  TransactionDto,
  TransactionType,
  WalletBalanceDto,
} from '@/lib/feature/wallet/dto/wallet.dto';
import { walletService } from '@/lib/feature/wallet/services/wallet.service';
import TransactionCharts from '@/lib/feature/wallet/components/TransactionCharts';
import WalletActions from '@/lib/feature/wallet/components/WalletActions';
import TransactionsTable from '@/lib/feature/wallet/components/TransactionsTable';

export default function DashboardPage() {
  const { user, token } = useAuth();

  const [balanceInfo, setBalanceInfo] = useState<WalletBalanceDto | null>(null);
  const [topUsers, setTopUsers] = useState<TopUserMetricDto[]>([]);
  const [transactions, setTransactions] = useState<TransactionDto[]>([]);
  const [chartTransactions, setChartTransactions] = useState<TransactionDto[]>([]);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<'ALL' | TransactionType>('ALL');
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 350);
    return () => clearTimeout(timer);
  }, [search]);

  const fetchMetrics = useCallback(async () => {
    if (!token) return;
    try {
      const [balRes, topUsersRes, recentTxRes] = await Promise.all([
        walletService.getMyBalance(),
        walletService.getTopTransactingUsers(10),
        walletService.getTransactions({ page: 1, limit: 100 }),
      ]);
      setBalanceInfo(balRes);
      setTopUsers(topUsersRes);
      setChartTransactions(recentTxRes.data);
    } catch (error) {
      console.error('Error fetching dashboard metrics:', error);
    }
  }, [token]);

  const fetchTransactions = useCallback(async () => {
    if (!token) return;
    setLoadingData(true);
    try {
      const res = await walletService.getTransactions({
        page,
        limit: 10,
        search: debouncedSearch.trim() || undefined,
        type: typeFilter !== 'ALL' ? typeFilter : undefined,
      });
      setTransactions(res.data);
      setTotalPages(res.meta.totalPages);
      setTotalItems(res.meta.total);
    } catch (error) {
      console.error('Error fetching paginated transactions:', error);
    } finally {
      setLoadingData(false);
    }
  }, [token, page, debouncedSearch, typeFilter]);

  useEffect(() => {
    fetchMetrics();
  }, [fetchMetrics]);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const handleRefreshAll = () => {
    fetchMetrics();
    fetchTransactions();
  };

  const totalPlatformVolume = topUsers.reduce((sum, u) => sum + u.totalVolume, 0);
  const topTransactor = topUsers[0];

  return (
    <AuthGuard mode="protected">
      <Head>
        <title>Dashboard - Crypto Wallet Admin</title>
      </Head>

      <div className="min-h-screen bg-slate-50 text-slate-900">
        <Navbar onRefresh={handleRefreshAll} />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <StatCard
              title="My Wallet Balance"
              value={formatCurrency(balanceInfo?.balance ?? user?.balance ?? 0)}
              icon={<Wallet className="w-4 h-4 text-indigo-600" />}
            />
            <StatCard
              title="Total User Volume"
              value={formatCurrency(totalPlatformVolume)}
              icon={<TrendingUp className="w-4 h-4 text-emerald-600" />}
            />
            <StatCard
              title="Top Transacting User"
              value={topTransactor ? topTransactor.username : '-'}
              subtitle={
                topTransactor
                  ? `Vol: ${formatCurrency(topTransactor.totalVolume)}`
                  : undefined
              }
              icon={<Users className="w-4 h-4 text-amber-600" />}
            />
            <StatCard
              title="Recorded Transactions"
              value={totalItems}
              icon={<Activity className="w-4 h-4 text-sky-600" />}
            />
          </div>

          <TransactionCharts topUsers={topUsers} transactions={chartTransactions} />

          <WalletActions onSuccess={handleRefreshAll} />

          <TransactionsTable
            transactions={transactions}
            loading={loadingData}
            search={search}
            onSearchChange={setSearch}
            typeFilter={typeFilter}
            onTypeFilterChange={(val) => {
              setTypeFilter(val);
              setPage(1);
            }}
            page={page}
            totalPages={totalPages}
            totalItems={totalItems}
            onPageChange={setPage}
          />
        </main>
      </div>
    </AuthGuard>
  );
}
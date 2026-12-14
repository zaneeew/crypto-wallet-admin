import React from 'react';
import {
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  ArrowDownLeft,
  ArrowUpRight,
} from 'lucide-react';
import { formatCurrency, formatDateTime } from '@/lib/core/utils/formatters';
import { TransactionDto, TransactionType } from '@/lib/feature/wallet/dto/wallet.dto';

interface TransactionsTableProps {
  transactions: TransactionDto[];
  loading: boolean;
  search: string;
  onSearchChange: (val: string) => void;
  typeFilter: 'ALL' | TransactionType;
  onTypeFilterChange: (val: 'ALL' | TransactionType) => void;
  page: number;
  totalPages: number;
  totalItems: number;
  onPageChange: (newPage: number) => void;
}

export default function TransactionsTable({
  transactions,
  loading,
  search,
  onSearchChange,
  typeFilter,
  onTypeFilterChange,
  page,
  totalPages,
  totalItems,
  onPageChange,
}: TransactionsTableProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-200 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-slate-900">User Transactions</h2>
          <p className="text-xs text-slate-500">
            Showing {transactions.length} of {totalItems} total transactions
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search user or description..."
              className="pl-9 pr-3 py-2 w-full sm:w-64 border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="relative">
            <Filter className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <select
              value={typeFilter}
              onChange={(e) =>
                onTypeFilterChange(e.target.value as 'ALL' | TransactionType)
              }
              className="pl-9 pr-8 py-2 border border-slate-300 rounded-lg text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="ALL">All Types</option>
              <option value="DEPOSIT">Deposit</option>
              <option value="TRANSFER">Transfer</option>
            </select>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <th className="py-3.5 px-6">Type</th>
              <th className="py-3.5 px-6">Sender</th>
              <th className="py-3.5 px-6">Receiver</th>
              <th className="py-3.5 px-6">Amount</th>
              <th className="py-3.5 px-6">Description</th>
              <th className="py-3.5 px-6">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-sm">
            {loading ? (
              <tr>
                <td colSpan={6} className="py-10 text-center text-slate-400">
                  Loading transactions...
                </td>
              </tr>
            ) : transactions.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-10 text-center text-slate-400">
                  No transactions found matching your filters.
                </td>
              </tr>
            ) : (
              transactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-50 transition">
                  <td className="py-3.5 px-6 whitespace-nowrap">
                    {tx.type === 'DEPOSIT' ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <ArrowDownLeft className="w-3.5 h-3.5" />
                        DEPOSIT
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-200">
                        <ArrowUpRight className="w-3.5 h-3.5" />
                        TRANSFER
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-6 font-medium text-slate-700 whitespace-nowrap">
                    {tx.sender}
                  </td>
                  <td className="py-3.5 px-6 font-medium text-slate-700 whitespace-nowrap">
                    {tx.receiver}
                  </td>
                  <td className="py-3.5 px-6 font-semibold text-slate-900 whitespace-nowrap">
                    {formatCurrency(tx.amount)}
                  </td>
                  <td className="py-3.5 px-6 text-slate-600 max-w-xs truncate">
                    {tx.description || '-'}
                  </td>
                  <td className="py-3.5 px-6 text-slate-500 whitespace-nowrap text-xs">
                    {formatDateTime(tx.createdAt)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
        <span className="text-xs text-slate-600">
          Page <span className="font-semibold">{page}</span> of{' '}
          <span className="font-semibold">{Math.max(totalPages, 1)}</span>
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={page <= 1 || loading}
            onClick={() => onPageChange(page - 1)}
            className="inline-flex items-center gap-1 px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>
          <button
            type="button"
            disabled={page >= totalPages || loading}
            onClick={() => onPageChange(page + 1)}
            className="inline-flex items-center gap-1 px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
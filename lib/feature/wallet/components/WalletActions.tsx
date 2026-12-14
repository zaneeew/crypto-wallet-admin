import React, { useState } from 'react';
import { ArrowDownLeft, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { extractApiError } from '@/lib/core/utils/formatters';
import { walletService } from '@/lib/feature/wallet/services/wallet.service';

interface WalletActionsProps {
  onSuccess: () => void;
}

export default function WalletActions({ onSuccess }: WalletActionsProps) {
  const [depositAmount, setDepositAmount] = useState('');
  const [depositDesc, setDepositDesc] = useState('');

  const [toUsername, setToUsername] = useState('');
  const [transferAmount, setTransferAmount] = useState('');
  const [transferDesc, setTransferDesc] = useState('');

  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleDeposit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setLoading(true);
    try {
      await walletService.deposit({
        amount: Number(depositAmount),
        description: depositDesc || undefined,
      });
      setDepositAmount('');
      setDepositDesc('');
      setFeedback({ type: 'success', text: 'Deposit successful!' });
      onSuccess();
    } catch (err) {
      setFeedback({ type: 'error', text: extractApiError(err, 'Failed to deposit funds') });
    } finally {
      setLoading(false);
    }
  };

  const handleTransfer = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setLoading(true);
    try {
      await walletService.transfer({
        toUsername: toUsername.trim(),
        amount: Number(transferAmount),
        description: transferDesc || undefined,
      });
      setToUsername('');
      setTransferAmount('');
      setTransferDesc('');
      setFeedback({ type: 'success', text: 'Transfer completed successfully!' });
      onSuccess();
    } catch (err) {
      setFeedback({ type: 'error', text: extractApiError(err, 'Failed to transfer funds') });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Quick Wallet Operations
          </h2>
          <p className="text-xs text-slate-500">
            Test live deposit & peer-to-peer wallet transfers directly from admin account
          </p>
        </div>
        {feedback && (
          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium ${
              feedback.type === 'success'
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                : 'bg-red-50 text-red-700 border border-red-200'
            }`}
          >
            {feedback.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4" />
            ) : (
              <AlertCircle className="w-4 h-4" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
        <form
          onSubmit={handleDeposit}
          className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-3"
        >
          <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700">
            <ArrowDownLeft className="w-4 h-4" />
            <span>Deposit Funds (USDT)</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="number"
              step="any"
              min="0.01"
              required
              value={depositAmount}
              onChange={(e) => setDepositAmount(e.target.value)}
              placeholder="Amount (e.g. 500)"
              className="px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <input
              type="text"
              value={depositDesc}
              onChange={(e) => setDepositDesc(e.target.value)}
              placeholder="Note (optional)"
              className="px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white text-xs font-medium rounded-lg transition cursor-pointer"
          >
            Deposit to My Wallet
          </button>
        </form>

        <form
          onSubmit={handleTransfer}
          className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-3"
        >
          <div className="flex items-center gap-2 text-sm font-semibold text-indigo-700">
            <Send className="w-4 h-4" />
            <span>Transfer Between Wallets</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              required
              value={toUsername}
              onChange={(e) => setToUsername(e.target.value)}
              placeholder="Recipient (e.g. alice)"
              className="px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              type="number"
              step="any"
              min="0.01"
              required
              value={transferAmount}
              onChange={(e) => setTransferAmount(e.target.value)}
              placeholder="Amount"
              className="px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              type="text"
              value={transferDesc}
              onChange={(e) => setTransferDesc(e.target.value)}
              placeholder="Note (optional)"
              className="px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white text-xs font-medium rounded-lg transition cursor-pointer"
          >
            Send Transfer
          </button>
        </form>
      </div>
    </div>
  );
}
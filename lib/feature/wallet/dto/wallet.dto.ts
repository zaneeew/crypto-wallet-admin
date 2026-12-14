export type TransactionType = 'DEPOSIT' | 'TRANSFER';

export interface WalletBalanceDto {
  walletId: string;
  userId: string;
  username: string;
  balance: number;
  currency: string;
  updatedAt: string;
}

export interface DepositRequestDto {
  amount: number;
  description?: string;
}

export interface TransferRequestDto {
  toUsername: string;
  amount: number;
  description?: string;
}

export interface TransactionDto {
  id: string;
  type: TransactionType;
  amount: number;
  description: string | null;
  sender: string;
  receiver: string;
  createdAt: string;
}

export interface TransactionQueryDto {
  page?: number;
  limit?: number;
  search?: string;
  type?: TransactionType;
}

export interface PaginatedTransactionsDto {
  data: TransactionDto[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface TopUserMetricDto {
  userId: string;
  username: string;
  currentBalance: number;
  totalTransactions: number;
  totalVolume: number;
}
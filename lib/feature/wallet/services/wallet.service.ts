import axiosClient from '@/lib/core/api/axiosClient';
import {
  DepositRequestDto,
  PaginatedTransactionsDto,
  TopUserMetricDto,
  TransactionQueryDto,
  TransferRequestDto,
  WalletBalanceDto,
} from '@/lib/feature/wallet/dto/wallet.dto';

export const walletService = {
  async getMyBalance(): Promise<WalletBalanceDto> {
    const { data } = await axiosClient.get<WalletBalanceDto>('/wallets/balance');
    return data;
  },

  async deposit(payload: DepositRequestDto) {
    const { data } = await axiosClient.post('/wallets/deposit', payload);
    return data;
  },

  async transfer(payload: TransferRequestDto) {
    const { data } = await axiosClient.post('/wallets/transfer', payload);
    return data;
  },

  async getTopTransactingUsers(limit = 10): Promise<TopUserMetricDto[]> {
    const { data } = await axiosClient.get<TopUserMetricDto[]>(
      '/wallets/transactions/top-users',
      { params: { limit } },
    );
    return data;
  },

  async getTransactions(query: TransactionQueryDto): Promise<PaginatedTransactionsDto> {
    const { data } = await axiosClient.get<PaginatedTransactionsDto>(
      '/wallets/transactions',
      { params: query },
    );
    return data;
  },
};
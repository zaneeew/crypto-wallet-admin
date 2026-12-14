import axiosClient from '@/lib/core/api/axiosClient';
import { LoginRequestDto, LoginResponseDto } from '@/lib/feature/auth/dto/auth.dto';

export const authService = {
  async login(payload: LoginRequestDto): Promise<LoginResponseDto> {
    const { data } = await axiosClient.post<LoginResponseDto>('/auth/login', payload);
    return data;
  },
};
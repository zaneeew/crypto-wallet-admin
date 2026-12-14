import { SessionUser } from '@/lib/core/context/AuthContext';

export interface LoginRequestDto {
  username: string;
  password: string;
}

export interface LoginResponseDto {
  access_token: string;
  user: SessionUser;
}
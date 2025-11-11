import { LoginCredentials, User, Card, ApiResponse } from '../types';
import { MOCK_USERS, MOCK_CARDS } from './mockData';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const mockApi = {
  async login(credentials: LoginCredentials): Promise<ApiResponse<User>> {
    await delay(1000);

    const user = Object.values(MOCK_USERS).find(
      u => u.username === credentials.username && u.password === credentials.password
    );

    if (!user) {
      return {
        success: false,
        message: 'نام کاربری یا رمز عبور نامعتبر است',
      };
    }

    const token = btoa(`${user.username}:${Date.now()}`);

    return {
      success: true,
      data: {
        username: user.username,
        role: user.role,
        token,
      },
    };
  },

  async getCards(role: string): Promise<ApiResponse<Card[]>> {
    await delay(800);

    const limit = role === 'admin' ? 5 : 10;
    const cards = MOCK_CARDS.slice(0, limit);

    return {
      success: true,
      data: cards,
    };
  },
};


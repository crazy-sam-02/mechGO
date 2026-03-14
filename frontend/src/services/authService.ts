import api from '@/src/services/api';

type AuthResponse = {
  user: {
    id: string;
    name: string;
    email: string;
    role?: string;
    phone?: string;
  };
  token: string;
};

export const login = async (email: string, password: string) => {
  const response = await api.post<AuthResponse>('/auth/login', { email, password });
  return response.data;
};

export const register = async (payload: {
  name: string;
  email: string;
  password: string;
  phone?: string;
}) => {
  const response = await api.post<AuthResponse>('/auth/register', payload);
  return response.data;
};

export const getProfile = async () => {
  const response = await api.get<AuthResponse['user']>('/users/profile');
  return response.data;
};

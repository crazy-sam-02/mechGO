import api from '@/src/services/api';

export const updateProfile = async (payload: {
  name?: string;
  email?: string;
  phone?: string;
  password?: string;
}) => {
  const response = await api.put('/users/profile', payload);
  return response.data;
};

export const addVehicle = async (payload: {
  type: string;
  brand: string;
  model: string;
  year: number;
}) => {
  const response = await api.post('/users/vehicle', payload);
  return response.data;
};

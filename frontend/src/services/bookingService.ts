import api from '@/src/services/api';

export type Booking = {
  _id: string;
  issueDescription: string;
  status: string;
  location: { address: string };
  price?: number;
  createdAt: string;
};

export type CreateBookingInput = {
  vehicleId: string;
  issueDescription: string;
  location: {
    address: string;
  };
  mechanicId?: string;
  price?: number;
};

export const createBooking = async (payload: CreateBookingInput) => {
  const response = await api.post<Booking>('/bookings', payload);
  return response.data;
};

type BookingListResponse =
  | Booking[]
  | {
      items?: Booking[];
    };

export const getBookings = async () => {
  const response = await api.get<BookingListResponse>('/bookings');
  if (Array.isArray(response.data)) {
    return response.data;
  }
  return response.data.items ?? [];
};

export const updateBookingStatus = async (bookingId: string, status: string) => {
  const response = await api.put<Booking>(`/bookings/${bookingId}/status`, { status });
  return response.data;
};

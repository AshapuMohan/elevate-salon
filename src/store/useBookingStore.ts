import { create } from 'zustand';
import { createBooking } from '../app/actions/booking';

interface BookingState {
  service: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  isSubmitting: boolean;
  isSuccess: boolean;
  bookingData: any;
  setField: (field: keyof Omit<BookingState, 'setField' | 'submitBooking' | 'resetForm' | 'bookingData'>, value: string | boolean) => void;
  submitBooking: () => Promise<void>;
  resetForm: () => void;
}

export const useBookingStore = create<BookingState>((set, get) => ({
  service: '',
  date: '',
  time: '',
  name: '',
  phone: '',
  isSubmitting: false,
  isSuccess: false,
  bookingData: null,
  setField: (field, value) => set({ [field]: value }),
  submitBooking: async () => {
    const { name, phone, service, date, time } = get();
    if (!name || !phone || !service || !date || !time) return;
    
    set({ isSubmitting: true });
    
    const result = await createBooking({ name, phone, service, date, time });

    if (result.success) {
      set({ isSubmitting: false, isSuccess: true, bookingData: result.booking });
    } else {
      set({ isSubmitting: false, isSuccess: false });
      alert(result.error);
    }
  },
  resetForm: () => set({
    service: '',
    date: '',
    time: '',
    name: '',
    phone: '',
    isSuccess: false,
    bookingData: null,
  })
}));

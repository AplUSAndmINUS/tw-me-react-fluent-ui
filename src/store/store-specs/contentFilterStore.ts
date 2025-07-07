import { create } from 'zustand';

export type ContentViewType = 'grid' | 'small-tile' | 'large-tile';

interface ContentFilterState {
  viewType: ContentViewType;
  startDate: Date;
  endDate: Date;
  isCalendarOpen: boolean;
  setViewType: (viewType: ContentViewType) => void;
  setStartDate: (date: Date) => void;
  setEndDate: (date: Date) => void;
  setDateRange: (startDate: Date, endDate: Date) => void;
  toggleCalendar: () => void;
  setCalendarOpen: (isOpen: boolean) => void;
}

const defaultStartDate = new Date();
defaultStartDate.setMonth(defaultStartDate.getMonth() - 12); // 1 year ago

const defaultEndDate = new Date(); // Today

export const useContentFilterStore = create<ContentFilterState>((set) => ({
  viewType: 'grid',
  startDate: defaultStartDate,
  endDate: defaultEndDate,
  isCalendarOpen: false,

  setViewType: (viewType) => set({ viewType }),

  setStartDate: (startDate) => set({ startDate }),

  setEndDate: (endDate) => set({ endDate }),

  setDateRange: (startDate, endDate) => set({ startDate, endDate }),

  toggleCalendar: () =>
    set((state) => ({ isCalendarOpen: !state.isCalendarOpen })),

  setCalendarOpen: (isCalendarOpen) => set({ isCalendarOpen }),
}));

import { createSlice, nanoid, createSelector } from '@reduxjs/toolkit';
import { encryptData } from '../utils/cryptoUtils';

/**
 * 🏥 APPOINTMENTS SLICE 
 * Centralized logic for AES Security, State Persistence, and Analytics.
 */
const initialState = {
  list: [
    { 
      id: '1', 
      // 🛡️ Default data initialization with AES Encryption
      patientName: encryptData('Vijay '), 
      doctorName: 'Dr. Aris Hussein', 
      date: '2026-03-11T10:00:00', 
      status: 'Confirmed',
      createdAt: new Date().toISOString()
    },
  ],
  viewFilter: 'All', 
  lastUpdated: new Date().toISOString(),
};

const appointmentsSlice = createSlice({
  name: 'appointments',
  initialState,
  reducers: {
    // 1. ADD: Dispatch pannum pothe 'prepare' callback moolama data-ah encrypt panroam
    addAppointment: {
      prepare(patientName, date, doctorName) {
        return {
          payload: {
            id: nanoid(), 
            patientName: encryptData(patientName), // 🔒 Real-time AES Encryption
            date,
            doctorName: doctorName || 'Dr. Aris Hussein',
            status: 'Pending',
            createdAt: new Date().toISOString(),
          },
        };
      },
      reducer(state, action) {
        state.list.unshift(action.payload); // Top level entry
        state.lastUpdated = new Date().toISOString();
      }
    },

    // 2. UPDATE: Status management (Pending -> Confirmed -> Completed)
    updateStatus: (state, action) => {
      const { id, status } = action.payload;
      const appt = state.list.find((a) => a.id === id);
      if (appt) {
        appt.status = status;
        state.lastUpdated = new Date().toISOString();
      }
    },

    // 3. DELETE: Record removal
    deleteAppointment: (state, action) => {
      state.list = state.list.filter((a) => a.id !== action.payload);
      state.lastUpdated = new Date().toISOString();
    },

    // 4. FILTER: Page-level view filtering
    setViewFilter: (state, action) => {
      state.viewFilter = action.payload;
    }
  },
});

// --- 🧠 ADVANCED SELECTORS (The Analytics Engine) ---

const selectList = (state) => state.appointments.list;
const selectFilter = (state) => state.appointments.viewFilter;

// A. Stats Selector: UI counters and Analytics page metrics
export const selectDashboardStats = createSelector(
  [selectList],
  (list) => ({
    total: list.length,
    pending: list.filter(a => a.status === 'Pending').length,
    confirmed: list.filter(a => a.status === 'Confirmed').length,
    completed: list.filter(a => a.status === 'Completed').length,
    successRate: list.length ? Math.round((list.filter(a => a.status === 'Completed').length / list.length) * 100) : 0
  })
);

// B. Memoized Filtered List: Ensures UI only re-renders when data actually changes
export const selectFilteredAppointments = createSelector(
  [selectList, selectFilter],
  (list, filter) => {
    if (filter === 'All') return list;
    return list.filter(a => a.status === filter);
  }
);

export const { 
  addAppointment, 
  updateStatus, 
  deleteAppointment, 
  setViewFilter 
} = appointmentsSlice.actions;

export default appointmentsSlice.reducer;
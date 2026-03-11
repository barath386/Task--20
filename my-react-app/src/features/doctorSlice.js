import { createSlice, createSelector } from '@reduxjs/toolkit';

const initialState = {
  currentDoctor: {
    id: 'DOC-101',
    name: 'Dr. Aris Hussein',
    specialty: 'Senior Cardiologist',
    hospital: 'City Medical Center',
    avatar: 'https://i.pravatar.cc/150?u=doc101',
    isOnline: true,
    lastActive: new Date().toISOString(),
    // 🚀 Intermediate Analytics Data
    stats: {
      rating: 4.8,
      experience: '12 Years',
      joinedDate: '2022-01-15'
    }
  },
  isLoading: false,
  error: null,
};

const doctorSlice = createSlice({
  name: 'doctor',
  initialState,
  reducers: {
    // 1. TOGGLE STATUS: Online/Offline flip with timestamp
    toggleStatus: (state) => {
      state.currentDoctor.isOnline = !state.currentDoctor.isOnline;
      state.currentDoctor.lastActive = new Date().toISOString();
    },

    // 2. UPDATE PROFILE: Merging new profile data via Immer
    updateProfile: (state, action) => {
      state.currentDoctor = { ...state.currentDoctor, ...action.payload };
    },

    // 3. ASYNC STATES: API calls handle panna use aagum
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.isLoading = false;
    }
  },
});

// --- ADVANCED MEMOIZED SELECTORS ---

// Base Selector
export const selectDoctorState = (state) => state.doctor;
export const selectDoctor = (state) => state.doctor.currentDoctor;

// 🧠 Derived Logic: Profile Header Summary
export const selectDoctorSummary = createSelector(
  [selectDoctor],
  (doctor) => `${doctor.name} | ${doctor.specialty} @ ${doctor.hospital}`
);

// 📊 Analytics Logic: Calculated Experience for Dashboard
export const selectDoctorPerformance = createSelector(
  [selectDoctor],
  (doctor) => ({
    displayRating: `⭐ ${doctor.stats.rating}`,
    isHighlyRated: doctor.stats.rating > 4.5,
    lastSeen: new Date(doctor.lastActive).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  })
);

export const { toggleStatus, updateProfile, setLoading, setError } = doctorSlice.actions;
export default doctorSlice.reducer;
import { configureStore } from '@reduxjs/toolkit';
import appointmentsReducer from '../features/appointmentsSlice';
import doctorReducer from '../features/doctorSlice';
import { encryptData } from '../utils/cryptoUtils';

/**
 * 🏥 HEALTHSYNC CENTRAL STORE
 * App-oda full state management logic-ah integrate panra "Central Brain".
 */
export const store = configureStore({
  reducer: {
    // 📂 Registering Reducers
    appointments: appointmentsReducer,
    doctor: doctorReducer,
  },

  // 🚀 INTERMEDIATE LOGIC: Advanced Middleware
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // 🛡️ AES Encrypted strings handle panna bypass logic
        ignoredActions: ['appointments/addAppointment', 'appointments/updateStatus'],
        ignoredActionPaths: ['payload.date'],
        ignoredPaths: ['appointments.list'],
      },
    }),

  // 🛡️ SECURITY & DEBUGGING: Production-la disable aayidum
  devTools: process.env.NODE_ENV !== 'production',
});

/**
 * 🚀 FIXED: LOCAL STORAGE AUTOMATION LOGIC
 * Store-la entha change vandhaalum (Add/Update/Delete), 
 * full list-ayum AES-256 format-la encrypt panni browser-la save pannum.
 */
store.subscribe(() => {
  const state = store.getState();
  
  try {
    // 1. Full appointments array-ah edukirom
    const appointmentsList = state.appointments.list;
    
    // 2. Full list-ah string-ah mathi encrypt panroam 🛡️
    const encryptedData = encryptData(JSON.stringify(appointmentsList));
    
    // 3. Local Storage-la save panroam. Ippo multiple records secure-ah store aagum.
    localStorage.setItem('healthSync_data', encryptedData);
    
    // Console-la verify panna (Optional)
    console.log(`🔐 Security Update: ${appointmentsList.length} records encrypted and synced.`);
  } catch (error) {
    console.error("Encryption/Storage Error:", error);
  }
});

export default store;
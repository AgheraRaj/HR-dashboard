// Configures the Redux store that powers auth, people, attendance, and leave state.
import { configureStore } from '@reduxjs/toolkit';
import rootReducer from '@/store/rootReducer';

export const store = configureStore({
  reducer: rootReducer,
});

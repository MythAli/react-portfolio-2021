import { configureStore } from '@reduxjs/toolkit';

const store = configureStore({
  reducer: {
    // intro: introSlice.reducer,
  },
});

export default store;

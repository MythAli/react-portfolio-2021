import { createSlice } from '@reduxjs/toolkit';

const somethingInitial = {};

const somethingSlice = createSlice({
  name: 'something',
  initialState: somethingInitial,
  reducers: {
    // ... reducers
  },
});

export const somethingActions = somethingSlice.actions;

export default somethingSlice;

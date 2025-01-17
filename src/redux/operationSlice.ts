import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  isInBound: false,
}

export const operationSlice = createSlice({
  name: 'operation',
  initialState,
  reducers: {
    toggleBound: (state, action) => {
      // Redux Toolkit allows us to write "mutating" logic in reducers. It
      // doesn't actually mutate the state because it uses the Immer library,
      // which detects changes to a "draft state" and produces a brand new
      // immutable state based off those changes
      state.isInBound = action.payload
    },
  },
})

// Action creators are generated for each case reducer function
export const { toggleBound } = operationSlice.actions

export default operationSlice.reducer
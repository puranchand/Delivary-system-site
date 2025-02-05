import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  settingUserList: [],
  orderProcessingUserList: [],
  plottingUserList: [],
  plansUserList: [],
  mappedOutUserList: [],
  shipmentUserList: [],
}

export const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    handleSettingUserList: (state, action) => {
      state.settingUserList = action.payload
    },
    handleOrderProcessingUserList: (state, action) => {
      state.orderProcessingUserList = action.payload
    },
    handlePlottingUserList: (state, action) => {
      state.plottingUserList = action.payload
    },
    handlePlansUserList: (state, action) => {
      state.plansUserList = action.payload
    },
    handleMappedOutUserList: (state, action) => {
      state.mappedOutUserList = action.payload
    },
    handleShipmentUserList: (state, action) => {
      state.shipmentUserList = action.payload
    },
  },
})

// Action creators are generated for each case reducer function
export const { 
  handleSettingUserList,
  handleOrderProcessingUserList,
  handlePlottingUserList,
  handlePlansUserList,
  handleMappedOutUserList,
  handleShipmentUserList
} = usersSlice.actions

export default usersSlice.reducer
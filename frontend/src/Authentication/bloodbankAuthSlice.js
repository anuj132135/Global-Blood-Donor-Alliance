import { createSlice } from '@reduxjs/toolkit'

export const bloodbankAuthSlice = createSlice({
  name: 'bloodbank',
  initialState: {
    value: null
  },
  reducers: {
    setBloodbank : (state, action) =>{
      state.value = action.payload
    } 
  }
})

export const { setBloodbank } = bloodbankAuthSlice.actions

export default bloodbankAuthSlice.reducer
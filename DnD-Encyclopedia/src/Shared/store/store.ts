import { configureStore } from '@reduxjs/toolkit'
import userReducer from '../redux/user/userSlicer'
import { userMiddleware } from '../middleware/userMiddleware'

export const store = configureStore({
  reducer: {
    user: userReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(userMiddleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

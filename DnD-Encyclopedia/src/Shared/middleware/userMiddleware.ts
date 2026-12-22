import type { Middleware } from '@reduxjs/toolkit'
import { getUserToken } from '../api/authApi'
import {
  clearUserData,
  setIsLoading,
  setToken,
  setUserData,
  setUserError,
} from '../redux/user/userSlicer'

let activeRequestId = 0

export const userMiddleware: Middleware = (store) => (next) => (action) => {
  const result = next(action)

  if (setToken.match(action)) {
    const token = action.payload

    if (!token) {
      store.dispatch(clearUserData())
      return result
    }

    const requestId = ++activeRequestId
    store.dispatch(setIsLoading(true))

    void getUserToken()
      .then((user) => {
        if (requestId !== activeRequestId) return
        store.dispatch(setUserData(user))
      })
      .catch((err: unknown) => {
        if (requestId !== activeRequestId) return
        const message =
          err instanceof Error ? err.message : 'Failed to load current user'
        store.dispatch(setUserError(message))
      })
  }

  return result
}

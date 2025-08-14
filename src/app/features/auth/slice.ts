import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { AuthState, AuthResponse } from './types'
import * as authService from './services'

const initialState: AuthState = {
  user: JSON.parse(localStorage.getItem('user') || 'null'),
  token: localStorage.getItem('token'),
  loading: false,
  error: null,
}

export const login = createAsyncThunk<AuthResponse, { email: string; password: string }>(
  'auth/login',
  async ({ email, password }, thunkAPI) => {
    try {
      const res = await authService.loginService(email, password)
      localStorage.setItem('token', res.token)
      localStorage.setItem('user', JSON.stringify(res.user))
      return res
    } catch (err: any) {
      return thunkAPI.rejectWithValue(err.message)
    }
  }
)

export const register = createAsyncThunk<AuthResponse, { name: string; email: string; password: string }>(
  'auth/register',
  async ({ name, email, password }, thunkAPI) => {
    try {
      const res = await authService.registerService(name, email, password)
      localStorage.setItem('token', res.token)
      localStorage.setItem('user', JSON.stringify(res.user))
      return res
    } catch (err: any) {
      return thunkAPI.rejectWithValue(err.message)
    }
  }
)

export const oauthLogin = createAsyncThunk<AuthResponse, { token: string; user: any }>(
  'auth/oauthLogin',
  async ({ token, user }, thunkAPI) => {
    try {
      const res = await authService.oauthCallbackService(token, user)
      return res
    } catch (err: any) {
      return thunkAPI.rejectWithValue(err.message)
    }
  }
)


const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null
      state.token = null
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload.user
        state.token = action.payload.token
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })

      .addCase(register.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(register.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload.user
        state.token = action.payload.token
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      .addCase(oauthLogin.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(oauthLogin.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload.user
        state.token = action.payload.token
      })
      .addCase(oauthLogin.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })

  },
})

export const { logout } = authSlice.actions
export default authSlice.reducer

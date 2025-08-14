import * as authApi from '../../api/auth'
import type { AuthResponse } from './types'

export async function loginService(email: string, password: string): Promise<AuthResponse> {
  try {
    return await authApi.login(email, password)
  } catch (error: any) {
    throw new Error(error.response?.data?.message || 'Login failed')
  }
}

export async function registerService(name: string, email: string, password: string): Promise<AuthResponse> {
  try {
    return await authApi.register(name, email, password)
  } catch (error: any) {
    throw new Error(error.response?.data?.message || 'Register failed')
  }
}

export async function oauthCallbackService(token: string, user: any): Promise<AuthResponse> {
  // Simulasi seperti login biasa
  localStorage.setItem('token', token)
  localStorage.setItem('user', JSON.stringify(user))
  return { token, user }
}


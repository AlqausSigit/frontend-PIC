import http from '@/plugins/axios'
import { CONFIG_KEY } from '@/api/mockDb'
import { mapApiUser } from './mappers'

function saveSession(user, token) {
  const config = JSON.parse(localStorage.getItem(CONFIG_KEY) || '{}')

  config.currentUser = user
  config.apiEndpoint = http.defaults.baseURL

  localStorage.setItem(CONFIG_KEY, JSON.stringify(config))
  localStorage.setItem('atlas_token', token)
}

export async function login(username, password, role) {
  try {
    const { data } = await http.post('/login', {
      username,
      password,
      role
    })

    let user = data.user

    if (!user && data.token) {
      localStorage.setItem('atlas_token', data.token)

      const me = await http.get('/me')
      user = me.data.user
    }

    const formatted = mapApiUser(user)

    saveSession(formatted, data.token)

    return {
      success: true,
      user: formatted,
      token: data.token
    }
  } catch (err) {
    return {
      success: false,
      message: err.response?.data?.message || 'Gagal login ke server'
    }
  }
}

export async function logout() {
  try {
    await http.post('/logout')
  } catch {}

  localStorage.removeItem('atlas_token')

  const config = JSON.parse(localStorage.getItem(CONFIG_KEY) || '{}')
  config.currentUser = null
  localStorage.setItem(CONFIG_KEY, JSON.stringify(config))

  return { success: true }
}

export function getCurrentUser() {
  try {
    const config = JSON.parse(localStorage.getItem(CONFIG_KEY))
    return config?.currentUser || null
  } catch {
    return null
  }
}

export async function register(payload) {
  const { data } = await http.post('/register', payload)
  return data
}
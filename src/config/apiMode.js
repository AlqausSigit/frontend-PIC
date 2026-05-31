/**
 * Mode data: mock (localStorage) atau backend Laravel.
 * Set VITE_USE_MOCK_API=false di .env untuk pakai API.
 */
export const USE_MOCK_API =
  import.meta.env.VITE_USE_MOCK_API === 'true' ||
  import.meta.env.VITE_USE_MOCK_API === true

export const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api'

export function isMockApi() {
  return USE_MOCK_API
}

export default { USE_MOCK_API, API_BASE_URL, isMockApi }

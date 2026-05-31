import { isMockApi } from '@/config/apiMode'

/** Jalankan mock (sync) atau remote (async) dengan interface Promise. */
export function apiCall(mockFn, remoteFn) {
  return (...args) => {
    if (isMockApi()) {
      return Promise.resolve(mockFn(...args))
    }
    return remoteFn(...args)
  }
}

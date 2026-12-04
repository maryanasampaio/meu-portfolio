export function mockApi<T>(data: T, delay = 150): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), delay))
}

import { API_BASE_URL, API_TOKEN } from "./config";

export async function request<T>(path: string, params: Record<string, string> = {}): Promise<T> {
  const url = new URL(API_BASE_URL + path)
  url.searchParams.set('language', 'ru-RU')
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value)
  }

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${API_TOKEN}`,
      accept: 'application/json',
    },
  })

  if (!response.ok) {
    throw new Error(`Ошибка запроса: ${response.status}`)
  }

  return response.json() as Promise<T>
}

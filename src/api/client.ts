import { Platform } from "react-native";
import Constants from "expo-constants";

// Prefer public env vars; fallback to dynamic config extra; finally to local dev server
const publicEnvApiUrl =
  process.env.EXPO_PUBLIC_API_URL ||
  process.env.EXPO_PUBLIC_API_URL_PROD ||
  process.env.EXPO_PUBLIC_API_URL_STAGING ||
  undefined;

const configExtraApiUrl = (Constants.expoConfig?.extra as any)?.apiBaseUrl as
  | string
  | undefined;

const defaultLocalApiUrl = Platform.select({
  ios: "http://localhost:3000",
  android: "http://10.0.2.2:3000",
  default: "http://localhost:3000",
})!;

const API_BASE_URL = publicEnvApiUrl || configExtraApiUrl || defaultLocalApiUrl;

export async function apiFetch<TResponse>(
  path: string,
  options: RequestInit = {}
): Promise<TResponse> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    const message = `API error ${response.status} ${response.statusText}`;
    throw new Error(message);
  }

  if (response.status === 204) {
    return undefined as TResponse;
  }

  return (await response.json()) as TResponse;
}

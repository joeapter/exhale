import * as SecureStore from "expo-secure-store";

const BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:3000";
const TOKEN_KEY = "exhale_mobile_token";

export async function getToken(): Promise<string | null> {
  return SecureStore.getItemAsync(TOKEN_KEY);
}

export async function setToken(token: string): Promise<void> {
  return SecureStore.setItemAsync(TOKEN_KEY, token);
}

export async function clearToken(): Promise<void> {
  return SecureStore.deleteItemAsync(TOKEN_KEY);
}

let onUnauthorized: (() => void) | null = null;

export function setUnauthorizedHandler(fn: (() => void) | null) {
  onUnauthorized = fn;
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = await getToken();
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers ?? {}),
    },
  });

  if (!res.ok) {
    if (res.status === 401) onUnauthorized?.();
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error ?? `Request failed: ${res.status}`);
  }

  return res.json();
}

export async function login(email: string, password: string) {
  const data = await request<{ token: string; user: { id: string; email: string; name: string | null; role: string } }>(
    "/api/mobile/auth",
    { method: "POST", body: JSON.stringify({ email, password }) }
  );
  await setToken(data.token);
  return data.user;
}

// Retreats
export const api = {
  retreats: {
    list: () => request<{ retreats: unknown[] }>("/api/mobile/retreats"),
    get: (id: string) => request<{ retreat: unknown }>(`/api/mobile/retreats/${id}`),
    getBudget: (id: string) => request<{ budget: unknown }>(`/api/mobile/retreats/${id}/budget`),
    saveBudget: (id: string, data: unknown) =>
      request<{ budget: unknown }>(`/api/mobile/retreats/${id}/budget`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    getProfitability: (id: string) =>
      request<{ profitability: unknown }>(`/api/mobile/retreats/${id}/profitability`),
  },
  registrations: {
    list: (params?: { retreatId?: string; status?: string }) => {
      const qs = new URLSearchParams();
      if (params?.retreatId) qs.set("retreatId", params.retreatId);
      if (params?.status) qs.set("status", params.status);
      return request<{ registrations: unknown[] }>(`/api/mobile/registrations?${qs}`);
    },
    get: (id: string) => request<{ registration: unknown }>(`/api/mobile/registrations/${id}`),
  },
  expenses: {
    list: (retreatId?: string) => {
      const qs = retreatId ? `?retreatId=${retreatId}` : "";
      return request<{ expenses: unknown[] }>(`/api/mobile/expenses${qs}`);
    },
    create: (data: unknown) =>
      request<{ expense: unknown }>("/api/mobile/expenses", {
        method: "POST",
        body: JSON.stringify(data),
      }),
  },
  receipts: {
    list: (status = "UNREVIEWED") =>
      request<{ receipts: unknown[] }>(`/api/mobile/receipts?status=${status}`),
    allocate: (id: string, data: unknown) =>
      request<{ expense: unknown; receipt: unknown }>(`/api/mobile/receipts/${id}/allocate`, {
        method: "POST",
        body: JSON.stringify(data),
      }),
    dismiss: (id: string) =>
      request<{ receipt: unknown }>(`/api/mobile/receipts/${id}/dismiss`, { method: "POST" }),
  },
  upload: {
    receipt: async (uri: string, notes?: string) => {
      const token = await getToken();
      const form = new FormData();
      const filename = uri.split("/").pop() ?? "receipt.jpg";
      const ext = filename.split(".").pop() ?? "jpg";
      form.append("file", { uri, name: filename, type: `image/${ext}` } as unknown as Blob);
      if (notes) form.append("notes", notes);

      const res = await fetch(`${BASE_URL}/api/mobile/upload`, {
        method: "POST",
        headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: form,
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error ?? "Upload failed");
      }
      return res.json() as Promise<{ receipt: unknown }>;
    },
  },
};

import type {
  AvatarFormData,
  CardData,
  CardFormData,
  UserData,
  UserFormData,
} from "../types/types";

interface ApiOptions {
  baseUrl: string;
  headers: Record<string, string>;
}

// Encapsula toda la comunicación con el servidor de "Around the U.S.".
class Api {
  private readonly baseUrl: string;
  private readonly headers: Record<string, string>;

  constructor(options: ApiOptions) {
    this.baseUrl = options.baseUrl;
    this.headers = options.headers;
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers: this.headers,
    });

    if (!response.ok) {
      throw new Error(`Error: ${response.status}`);
    }

    return (await response.json()) as T;
  }

  // --- Usuario ---

  getUserInfo(): Promise<UserData> {
    return this.request<UserData>("/users/me");
  }

  updateUserInfo(data: UserFormData): Promise<UserData> {
    return this.request<UserData>("/users/me", {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }

  updateAvatar(data: AvatarFormData): Promise<UserData> {
    return this.request<UserData>("/users/me/avatar", {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }

  // --- Tarjetas ---

  getInitialCards(): Promise<CardData[]> {
    return this.request<CardData[]>("/cards");
  }

  addCard(data: CardFormData): Promise<CardData> {
    return this.request<CardData>("/cards", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async deleteCard(cardId: string): Promise<void> {
    await this.request<unknown>(`/cards/${cardId}`, { method: "DELETE" });
  }

  addLike(cardId: string): Promise<CardData> {
    return this.request<CardData>(`/cards/${cardId}/likes`, { method: "PUT" });
  }

  removeLike(cardId: string): Promise<CardData> {
    return this.request<CardData>(`/cards/${cardId}/likes`, {
      method: "DELETE",
    });
  }
}

// Se exporta una instancia ya configurada, no la clase.
export const api = new Api({
  baseUrl: "https://around-api.es.tripleten-services.com/v1",
  headers: {
    authorization: "4140966a-c857-4215-8e58-ab5d38b92395",
    "Content-Type": "application/json",
  },
});

export default api;

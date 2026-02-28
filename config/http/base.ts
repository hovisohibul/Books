import { BaseUrl } from "./base-url";

export class Client {
  static async get<T>(url: string, params?: unknown) {
    const response = await BaseUrl.get<T>(url, { params });

    return response.data;
  }
}

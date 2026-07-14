import { authClient } from "./auth-client";


export const baseURL = 'http://localhost:3000'


export type FetchResponse<TData> = {
  statusMessage: string
  statusCode: number;
  data: TData
}
export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE"


export async function fetchAuthenticated<TReturnData>(url: string, httpMethod: HttpMethod = "GET", body?: object, headers?: HeadersInit)
  : Promise<FetchResponse<TReturnData>> {

  const cookies = authClient.getCookie();
  const authHeaders: HeadersInit = {
    ...headers,
    "Cookie": cookies
  };

  return normalFetch(url, httpMethod, body, authHeaders);
}

export async function normalFetch<TReturnData>(url: string, httpMethod: HttpMethod = "GET", body?: object, headers?: HeadersInit)
  : Promise<FetchResponse<TReturnData>> {

  const fullUrl = `${baseURL}${url.startsWith("/") ? "" : "/"}${url}`;
  const cookies = authClient.getCookie();
  const fullHeaders: HeadersInit = {
    ...headers,
    "Cookie": cookies,
    ...(body ? { 'Content-Type': 'application/json' } : {})
  };

  const response: Response = await fetch(fullUrl, {
    headers,
    credentials: "omit",
    method: httpMethod,
    ...(body ? { body: JSON.stringify(body) } : {})
  });

  const data: TReturnData = await response.json();

  return {
    statusMessage: response.statusText,
    statusCode: response.status,
    data
  };
}
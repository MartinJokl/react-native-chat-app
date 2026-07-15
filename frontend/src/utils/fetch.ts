import { MessageResponse } from "@/types/message-response";
import { authClient } from "./auth-client";
import baseUrl from "./base-url";

export type FetchResponse<TDataSuccess, TDataFail> = {
  statusMessage: string;
  statusCode: number;
  data: TDataSuccess;
  successful: true;
} | {
  statusMessage: string;
  statusCode: number;
  data: TDataFail;
  successful: false;
}

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE"


export async function fetchAuthenticated<TReturnData = {}, TFailData = MessageResponse>(url: string, httpMethod: HttpMethod = "GET", body?: object, headers?: HeadersInit)
  : Promise<FetchResponse<TReturnData, TFailData>> {

  const cookies = authClient.getCookie();
  const authHeaders: HeadersInit = {
    ...headers,
    "Cookie": cookies
  };

  return normalFetch<TReturnData, TFailData>(url, httpMethod, body, authHeaders);
}

export async function normalFetch<TReturnData = {}, TFailData = MessageResponse>(
  url: string, 
  httpMethod: HttpMethod = "GET", 
  body?: object, 
  headers?: HeadersInit)
  : Promise<FetchResponse<TReturnData, TFailData>> {

  const fullUrl = `${baseUrl}${url.startsWith("/") ? "" : "/"}${url}`;
  const fullHeaders: HeadersInit = {
    ...headers,
    ...(body ? { 'Content-Type': 'application/json' } : {})
  };

  const response: Response = await fetch(fullUrl, {
    headers: fullHeaders,
    credentials: "omit",
    method: httpMethod,
    ...(body ? { body: JSON.stringify(body) } : {})
  });

  let data: TReturnData | TFailData;
  const success = response.status >= 200 && response.status < 300;
  try {
    data = await response.json();
  }
  catch (error) {
    data = {} as TReturnData | TFailData;
  }
  
  return success 
  ? {
    statusMessage: response.statusText,
    statusCode: response.status,
    data: data as TReturnData,
    successful: true
  } : {
    statusMessage: response.statusText,
    statusCode: response.status,
    data: data as TFailData,
    successful: false
  }
}
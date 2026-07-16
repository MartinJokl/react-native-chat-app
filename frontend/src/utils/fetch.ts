import { MessageResponse } from "@/types/message-response";
import { authClient } from "./auth-client";
import baseUrl from "./base-url";

export type FetchResponse<TDataSuccess> = {
  statusMessage: string;
  statusCode: number;
  data: TDataSuccess;
}

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE"


export async function queryAuthenticated<TReturnData extends object>(url: string, headers?: HeadersInit): Promise<TReturnData> {
  const authHeaders: HeadersInit = {
    ...headers,
    "Cookie": authClient.getCookie()
  };

  const fullUrl = `${baseUrl}${url.startsWith("/") ? "" : "/"}${url}`;
  
  const response: Response = await fetch(fullUrl, {
    headers: authHeaders,
    credentials: process.env.EXPO_OS === 'web' ? "include" : "omit",
  });
  
  const data: TReturnData = await response.json();
  if (response.status < 200 || response.status >= 300) {
    throw new Error(isMessageResponse(data) ? data.message : "Request failed");
  }

  return data;
}

export async function fetchAuthenticated<TReturnData extends object = {}>(url: string, httpMethod: HttpMethod = "GET", body?: object, headers?: HeadersInit) : Promise<FetchResponse<TReturnData>> {

  const authHeaders: HeadersInit = {
    ...headers,
    "Cookie": authClient.getCookie(),
    ...(body ? { 'Content-Type': 'application/json' } : {})
  };
  
  const fullUrl = `${baseUrl}${url.startsWith("/") ? "" : "/"}${url}`;
  
  const response: Response = await fetch(fullUrl, {
    headers: authHeaders,
    credentials: process.env.EXPO_OS === 'web' ? "include" : "omit",
    method: httpMethod,
    ...(body ? { body: JSON.stringify(body) } : {})
  });
  
  let data: TReturnData;
  try {
    data = await response.json();
  }
  catch (error) {
    data = {} as TReturnData;
  }
  
  if (response.status < 200 || response.status >= 300) {
    throw new Error(isMessageResponse(data) ? data.message : "Request failed");
  }
  
  return {
    statusMessage: response.statusText,
    statusCode: response.status,
    data: data
  } 
}

function isMessageResponse(response: object): response is MessageResponse {
  return 'message' in response;
}
export type ClientWsMessage = ClientWsPongMessage | ClientWsMessageMessage;

export type ClientWsPongMessage = {
  type: 'pong';
}

export type ClientWsMessageMessage = {
  type: 'msg';
  content: string;
  tempId: number;
  contact: number;
}

export type ServerWsMessage = 
  ServerWsPingMessage 
  | ServerWsMessageMessage 
  | ServerWsSentMessage 
  | ServerWsContactChangeMessage;

export type ServerWsPingMessage = {
  type: 'ping';
}

export type ServerWsMessageMessage = {
  type: 'msg';
  content: string;
  contact: number;
  sender: string;
  id: number;
  createdAt: Date;
}

export type ServerWsSentMessage = {
  type: 'sent';
  contact: number;
  tempId: number;
  id: number;
}

export type ServerWsContactChangeMessage = {
  type: "contact-change";
  content: string;
  contact: number;
  createdAt: Date;
  id: number;
}
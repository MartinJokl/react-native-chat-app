export type ClientWsMessage = ClientWsPongMessage | ClientWsMessageMessage;

export type ClientWsPongMessage = {
  type: 'pong';
}

export type ClientWsMessageMessage = {
  type: 'msg';
  content: string;
  tempId: number;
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
  sender: string;
  id: number;
  createdAt: Date;
}

export type ServerWsSentMessage = {
  type: 'sent';
  tempId: number;
  id: number;
}

export type ServerWsContactChangeMessage = {
  type: "contact-change";
  content: string;
  createdAt: Date;
  id: number;
}
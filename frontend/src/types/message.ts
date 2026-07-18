export type NewMessage = {
  myMessage: true;
  content: string;
  id?: number;
  tempId: number;
  createdAt: Date;
  sent: boolean;
} | {
  myMessage: false
  content: string;
  sender: string | null;
  id: number;
  createdAt: Date;
}

export type FetchMessage = {
  content: string;
  sender: string | null;
  id: number;
  createdAt: Date;
}

export type FetchMessageResponse = {
  messages: FetchMessage[];
  hasNextPage: boolean;
}
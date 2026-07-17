

type Message = {
  content: string;
  sender: string;
  id: number;
  createdAt: Date;
}

export type MessageResponseBody = Message[];
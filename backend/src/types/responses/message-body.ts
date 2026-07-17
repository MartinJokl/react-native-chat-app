

type Message = {
  content: string;
  sender: string | null;
  id: number;
  createdAt: Date;
}

export type MessageResponseBody = Message[];
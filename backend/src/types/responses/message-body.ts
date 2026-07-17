

type Message = {
  content: string;
  contactId: number;
  senderId: string;
  id: number;
  createdAt: Date;
}

export type MessageResponseBody = Message[];
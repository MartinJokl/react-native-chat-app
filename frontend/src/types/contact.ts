export type FullContact = {
  myInfo: {
    id: number;
    blocked: boolean;
    customName: string | null;
  };
  contact: {
    id: number;
    backgroundColor: string;
  };
  otherUser: {
    username: string;
    displayname: string;
    blocked: boolean;
  };
}

export type FullContactWithNewMessageCount = FullContact & { newMessageCount: number }

export type Contact = {
  id: number;
  backgroundColor: string;
}
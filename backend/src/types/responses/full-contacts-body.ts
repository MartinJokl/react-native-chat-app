export type FullContactsResponseBody = FullContactWithNewMessageCount[]
export type FullContactResponseBody = FullContact;

type FullContact = {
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

type FullContactWithNewMessageCount = FullContact & { newMessageCount: number }
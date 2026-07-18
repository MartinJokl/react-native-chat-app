export type FullContactsResponseBody = FullContact[]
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
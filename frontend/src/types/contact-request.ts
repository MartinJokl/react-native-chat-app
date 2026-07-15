export type ContactRequest = {
  username: string;
  displayname: string;
  requestId: number;
  requestMessage: string;
  requestCreatedAt: Date;
};
export type ContactRequests = {
  fromMe: ContactRequest[];
  forMe: ContactRequest[];
};
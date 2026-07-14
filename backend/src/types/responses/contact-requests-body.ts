export type ContactRequestsResponseBody = {
  fromMe: {
    username: string;
    displayname: string;
    requestId: number;
    requestMessage: string;
    requestCreatedAt: Date;
  } [];
  forMe: {
    username: string;
    displayname: string;
    requestId: number;
    requestMessage: string;
    requestCreatedAt: Date;
  } [];
}
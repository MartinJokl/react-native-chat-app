export type UpdateContactRequestBody = {
  myInfo?: {
    blocked?: boolean;
    customName?: string;
  };
  contact?: {
    backgroundColor?: string;
  }
}

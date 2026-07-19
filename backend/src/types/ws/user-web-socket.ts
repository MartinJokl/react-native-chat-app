import WebSocket from "ws";

export default class UserWebSocket extends WebSocket {
  user = {
    id: '',
    displayname: ''
  };
  contactId: number = 0;
  isAlive: boolean = true;
}
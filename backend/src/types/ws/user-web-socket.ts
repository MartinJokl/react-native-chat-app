import WebSocket from "ws";

export default class UserWebSocket extends WebSocket {
  user = {
    id: '',
    displayname: ''
  };
  isAlive: boolean = true;
}
import WebSocket from "ws";

export default class UserWebSocket extends WebSocket {
  userId: string = '';
  isAlive: boolean = true;
}
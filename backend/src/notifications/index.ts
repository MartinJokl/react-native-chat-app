import sendAndroidNotification from "./android/send.ts";


export default async function sendNotification(
  devicePlatform: 'android' | 'ios', 
  deviceToken: string, 
  contactId: number, 
  notificationTitle: string, 
  notificationBody: string) {

  if (devicePlatform === 'android') {
    sendAndroidNotification(deviceToken, contactId, notificationTitle, notificationBody);
  }
  else if (devicePlatform === 'ios') {
    
  }
}
import * as Notifications from 'expo-notifications';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';
import { fetchAuthenticated } from './fetch';

const enableNotificationsKey = "enable-notifications";
const notificationTokenIdKey = "notification-token-id";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export async function onAppLoad() {
  if (Platform.OS !== 'android' && Platform.OS !== 'ios')
    return;
  const enabled = await getNotificationsEnabled();
  if (!enabled)
    return;

  const permission = await getPermission();
  if (!permission) {
    await disableNotifications();
    return;
  }

  const notificationTokenId = await SecureStore.getItemAsync(notificationTokenIdKey);
  if (!notificationTokenId) {
    const response = await sendPushToken();
    if (response.error)
      return;
    await SecureStore.setItemAsync(notificationTokenIdKey, response.tokenId);
  }
  else {
    const token = (await Notifications.getDevicePushTokenAsync()).data;
    try {
      await fetchAuthenticated(
        `/api/notification-token/${notificationTokenId}`,
        'PATCH',
        { token });
    }
    catch {

    }
  }
}

async function getPermission(): Promise<boolean> {
  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;
  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }
  if (finalStatus !== 'granted') {
    return false;
  }
  return true;
}

export async function sendPushToken()
: Promise<{
  error: true;
  errorMessage: string;
} | {
  error: false;
  tokenId: string
}> {
  if (Platform.OS !== 'android' && Platform.OS !== 'ios') 
    return { error: true, errorMessage: 'Notifications are not available on the web' };

  if (!(await getPermission())) {
    return { error: true, errorMessage: 'Notification permission is denied.' };
  }
  
  const token = (await Notifications.getDevicePushTokenAsync()).data;
  
  try {
    const response = await fetchAuthenticated<{ id: number }>("/api/notification-token", 'POST', {
      platform: Platform.OS,
      token
    });
    await SecureStore.setItemAsync(notificationTokenIdKey, response.data.id.toString());
    return { error: false, tokenId: response.data.id.toString() };
  }
  catch {
    return { error: true, errorMessage: 'Communication with server failed' };
  }

}
export async function deletePushToken()
: Promise<{
  error: true;
  errorMessage: string;
} | {
  error: false;
}> {
  const { status } = await Notifications.getPermissionsAsync();
  if (status !== 'granted') {
    return { error: false };
  }

  const token = (await Notifications.getDevicePushTokenAsync()).data;
  try {
    const response = await fetchAuthenticated<{ id: number }>(`/api/notification-token/${token}`, 'DELETE');
    await SecureStore.deleteItemAsync(notificationTokenIdKey);
    return { error: false };
  }
  catch {
    return { error: true, errorMessage: 'Communication with server failed' };
  }
}

export async function enableNotifications()
: Promise<{
  error: true;
  errorMessage: string;
} | {
  error: false;
}> {
  const response = await sendPushToken();
  if (response.error) return response;
  await SecureStore.setItemAsync(enableNotificationsKey, 'true');
  return response;
}
export async function disableNotifications()
: Promise<{
  error: true;
  errorMessage: string;
} | {
  error: false;
}> {
  const response = await deletePushToken();
  if (response.error) return response
  await SecureStore.setItemAsync(enableNotificationsKey, 'false');
  return response;
}
export async function getNotificationsEnabled(): Promise<boolean> {
  return (await SecureStore.getItemAsync(enableNotificationsKey)) !== 'false';
}
export function getNotificationsEnabledSync(): boolean {
  return SecureStore.getItem(enableNotificationsKey) !== 'false';
}

export function showNotification(title: string, body: string, contactId: number) {
  Notifications.scheduleNotificationAsync({
    content: {
      title,
      body,
      data: {
        url: `/chat/${contactId}`
      }
    },
    trigger: null,
  });
}
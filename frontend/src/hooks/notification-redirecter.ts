import { useEffect } from "react";
import * as Notifications from 'expo-notifications';
import { RelativePathString, router } from 'expo-router';
import { Platform } from "react-native";

export default function useNotificationRedirecter() {
  if (Platform.OS !== 'android' && Platform.OS !== 'ios')
    return;
  useEffect(() => {
    function redirect(notification: Notifications.Notification) {
      const url = notification.request.content.data?.url;
      if (typeof url === 'string') {
        router.replace(url as RelativePathString);
      }
    }

    const response = Notifications.getLastNotificationResponse();
    if (response?.notification) {
      redirect(response.notification);
    }

    const subscription = Notifications.addNotificationResponseReceivedListener(response => {
      redirect(response.notification);
    });

    return () => {
      subscription.remove();
    };
  }, []);
}
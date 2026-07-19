import { useFeedbackText } from "@/hooks/useFeedbackText";
import { colors, globalStyles } from "@/styles/global";
import { disableNotifications, enableNotifications, getNotificationsEnabledSync } from "@/utils/notifications";
import { useState } from "react";
import { Switch, View, Text, Platform } from "react-native";


export default function NotificationsToggle() {
  const [feedbackText, showFeedbackText] = useFeedbackText();
  const [enabled, setEnabled] = useState(
    (Platform.OS === 'ios' || Platform.OS === 'android') && getNotificationsEnabledSync());

  const [loading, setLoading] = useState(false);

  async function toggle() {
    if (Platform.OS !== 'ios' && Platform.OS !== 'android') {
      showFeedbackText('Notifications are not supported on the web.');
      return;
    }
    setLoading(true);
    const newValue = !enabled;
    setEnabled(newValue);
    if (newValue) {
      const response = await enableNotifications();
      if (response.error) {
        showFeedbackText(response.errorMessage);
        setEnabled(!newValue);
      }
    }
    else {
      const response = await disableNotifications();
      if (response.error) {
        showFeedbackText(response.errorMessage);
        setEnabled(!newValue);
      }
    }
    setLoading(false);
  }

  return (
    <>
      <View style={[globalStyles.horizontalWrapper, { paddingHorizontal: 8 }]}>
        <Text style={globalStyles.text}>Notifications</Text>
        <Switch
          value={enabled}
          onValueChange={toggle}
          disabled={loading}
          trackColor={{ false: colors.bgLight, true: colors.success }}
        />
      </View>
      <Text style={[globalStyles.feedbackText, { color: feedbackText.color }]}>
        {feedbackText.text}
      </Text>
    </>
  )
}
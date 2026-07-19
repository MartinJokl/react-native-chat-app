import getAccessToken from "./access-token.ts";


export default async function sendNotification(deviceToken: string, contactId: number, notificationTitle: string, notificationBody: string) {
  const accessToken = await getAccessToken();
  await fetch(`https://fcm.googleapis.com/v1/projects/${process.env.FCM_PROJECT_ID}/messages:send`, {
    method: 'POST',
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`
    },
    body: JSON.stringify({
      message: {
        data: {
          url: `/chat/${contactId}`
        },
        token: deviceToken,
        notification: {
          title: notificationTitle,
          body: notificationBody,
        }
      }
    })
  });
}
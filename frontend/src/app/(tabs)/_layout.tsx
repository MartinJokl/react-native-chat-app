import { colors } from "@/styles/global";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";
import { Text, View } from "react-native";

export default function TabLayout() {
  return (
    <Tabs 
      screenOptions={{
        sceneStyle: {
          backgroundColor: colors.bgDark
        },
        tabBarStyle: {
          backgroundColor: colors.bg,
          borderTopColor: colors.bg
        },
        tabBarActiveTintColor: colors.text,
        tabBarInactiveTintColor: colors.mutedText,
        headerStyle: {
          backgroundColor: colors.bgDark,
        },
        headerTitleStyle: {
          color: colors.text,
        },
        headerTitleAlign: 'center',
        headerShadowVisible: false,
      }}
    >
      <Tabs.Screen
        name='index'
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name='home' size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name='add-contact'
        options={{
          title: 'Add contact',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name='add-circle' size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name='contact-requests'
        options={{
          title: 'Contact requests',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name='list' size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name='settings'
        options={{
          title: 'Settings',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name='settings-sharp' size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  )
};
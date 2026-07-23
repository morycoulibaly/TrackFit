import { Tabs } from "expo-router";
import { LogBox } from "react-native";
import { Ionicons } from "@expo/vector-icons";


LogBox.ignoreAllLogs(); // Ignorer les avertissements de dépréciation et autres avertissements dans l'application

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#3b82d8',
        tabBarStyle: {
          backgroundColor: '#ffffff',
        },
        headerStyle: {
            backgroundColor: '#384e68',
            borderRadius: 10,
        },
        headerTintColor: '#ffffff',
        headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 25,
            textTransform: 'uppercase',
            padding: 10,
        },
        headerTitleAlign: 'center',
      }}>
      <Tabs.Screen name="index" options={{
            title: "TrackFit",
            tabBarLabel: "Home",
            tabBarIcon: ({ color, size, focused }) => (
              <Ionicons
               name={focused ? "home" : "home-outline"} color={color} size={size}
              />
            ),
         }} />
      <Tabs.Screen name="about" options={{
            title: "About",
            tabBarIcon: ({ color, size, focused }) => (
              <Ionicons name={focused ? "information-circle" : "information-circle-outline"} color={color} size={size} />
            ),
          }} />
      <Tabs.Screen name="+not-found" options={{}} />
    </Tabs>
  );
}


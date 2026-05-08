import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Beranda from "../screens/Beranda";
import Profile from "../screens/Profile";
import Ionicons from "@expo/vector-icons/Ionicons";
import { View } from "react-native";

const Tab = createBottomTabNavigator();

// Placeholder screens untuk tab yang belum ada
function ReelsScreen() {
  return <View style={{ flex: 1, backgroundColor: "#111" }} />;
}
function SendScreen() {
  return <View style={{ flex: 1, backgroundColor: "#111" }} />;
}
function SearchScreen() {
  return <View style={{ flex: 1, backgroundColor: "#111" }} />;
}

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === "Beranda") {
            iconName = "home";
          } else if (route.name === "Reels") {
            iconName = "play-circle-outline";
          } else if (route.name === "Send") {
            iconName = "paper-plane-outline";
          } else if (route.name === "Search") {
            iconName = "search-outline";
          } else if (route.name === "Profile") {
            iconName = "person-circle-outline";
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "white",
        tabBarInactiveTintColor: "gray",
        tabBarStyle: { backgroundColor: "#111", borderTopColor: "#222" },
        tabBarShowLabel: false, // ← sembunyikan label text
        headerShown: false,
      })}
    >
      <Tab.Screen name="Beranda" component={Beranda} />
      <Tab.Screen name="Reels" component={ReelsScreen} />
      <Tab.Screen name="Send" component={SendScreen} />
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen name="Profile" component={Profile} />
    </Tab.Navigator>
  );
}

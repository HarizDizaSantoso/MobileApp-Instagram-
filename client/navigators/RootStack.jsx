import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Login from "../screens/Login";
import TabNavigator from "./TabNavigator";
import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";

const Stack = createNativeStackNavigator();

export default function RootStack() {
  const { isSignedIn } = useContext(AuthContext);

  return (
    <Stack.Navigator>
      {isSignedIn ? (
        <Stack.Screen
          name="Beranda"
          component={TabNavigator}
          options={{ headerShown: false }}
        />
      ) : (
        <Stack.Screen
          name="Login"
          component={Login}
          options={{ headerShown: false }}
        />
      )}
    </Stack.Navigator>
  );
}

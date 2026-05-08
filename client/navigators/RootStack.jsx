import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Login from "../screens/Login";
import Beranda from "../screens/Beranda";

const Stack = createNativeStackNavigator();

export default function RootStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Login"
        component={Login}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Beranda"
        component={Beranda}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}

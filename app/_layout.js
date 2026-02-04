import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AppNavigator from "./navigation/AppNavigator";
import VaccineScreen from "./screens/VaccineScreen";
import DewormingScreen from "./screens/DewormingScreen";
const Stack = createNativeStackNavigator();

export default function RootLayout() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
  <Stack.Screen name="Home" component={AppNavigator} />
  <Stack.Screen name="Vaccine" component={VaccineScreen} />
  <Stack.Screen name="Deworming" component={DewormingScreen} />
</Stack.Navigator>

  );
}

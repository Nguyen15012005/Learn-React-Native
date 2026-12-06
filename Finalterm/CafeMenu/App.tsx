import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Provider } from "react-redux";
import HomeScreens from "./src/screens/HomeScreens";
import { NavigationContainer } from "@react-navigation/native";
import DetailScreens from "./src/screens/DetailScreens";
import CartScreens from "./src/screens/CartScreens";
import { store } from "./src/stores/store";

export type RootStackParamList = {
  Home: undefined;
  Detail: { id: string };
  Cart: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <SafeAreaProvider>
      <Provider store={store}>
        <NavigationContainer>
          <Stack.Navigator initialRouteName="Home">
            <Stack.Screen
              name="Home"
              component={HomeScreens}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Detail"
              component={DetailScreens}
              options={{ title: "Chi tiết" }}
            />
            <Stack.Screen
              name="Cart"
              component={CartScreens}
              options={{ title: "Giỏ hàng" }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </Provider>
    </SafeAreaProvider>
  );
}

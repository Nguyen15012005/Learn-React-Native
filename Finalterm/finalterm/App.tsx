import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Provider } from "react-redux";
import HomeScreens from "./src/screens/HomeScreens";
import DetailScreens from "./src/screens/DetailScreens";
import CartScreens from "./src/screens/CartScreens";
import StudentInformation from "./src/screens/StudentInformation";
import { NavigationContainer } from "@react-navigation/native";
import { store } from "./src/stores/Index";

export type RootStackParamList = {
  Home: undefined;
  Student: undefined;
  Detail: { id: string };
  Cart: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <SafeAreaProvider>
      <Provider store={store}>
        {" "}
        {/*  Câu 9 b */}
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
            <Stack.Screen
              name="Student"
              component={StudentInformation}
              options={{ title: "Thông tin sinh viên" }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </Provider>
    </SafeAreaProvider>
  );
}

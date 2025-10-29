import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import AsyncStorage from "@react-native-async-storage/async-storage";

import Register from "./screens/Register";
import BookingDetail from "./screens/BookingDetail";
import BookedSlots from "./screens/BookedSlots";
import BottomTabs from "./navigator/BottomTabs";

const Stack = createStackNavigator();

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    AsyncStorage.getItem("user").then((data) => {
      if (data) setUser(JSON.parse(data));
    });
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {user ? (
          <>
            <Stack.Screen name="Main">
              {() => <BottomTabs/>}
            </Stack.Screen>   

            <Stack.Screen name="BookingDetail" component={BookingDetail} />

            <Stack.Screen name="BookedSlots" component={BookedSlots} />
          </>
        ) : (
          <Stack.Screen name="Register">
            {(props) => <Register {...props} setUser={setUser} />}
          </Stack.Screen>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

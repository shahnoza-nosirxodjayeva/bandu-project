import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import Home from "../screens/Home";
import BookedSlots from "../screens/BookedSlots";

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen
        name="Home" 
        component={Home} 
        options={{
          tabBarIcon: ({ color, size }) => <Ionicons name="home" size={size} color={color} />
        }}
      />
      <Tab.Screen 
        name="BookedSlots" 
        component={BookedSlots} 
        options={{
          tabBarIcon: ({ color, size }) => <Ionicons name="book" size={size} color={color} />
        }}
      />
    </Tab.Navigator>
  );
}

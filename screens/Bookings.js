import React from "react";
import { View, Text, Button, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Home({ navigation, setUser }) {


  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem("user"); 
      setUser(null)
      navigation.navigate("Register"); 
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Home Page</Text>
      <Button title="Logout" onPress={handleLogout} />
    </View>
  );
}

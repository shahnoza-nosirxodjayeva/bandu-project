import React, { useState } from "react";
import { View, Text, TextInput, Button, Alert, Image } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const API_URL = "http://localhost:3000"; 

export default function Register({ navigation, setUser }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    if (!username || !password) {
      Alert.alert("Xato", "Username va password kiritilishi kerak");
      return;
    } 

    try {
      const checkRes = await fetch(`${API_URL}/users?username=${username}`);
      const existingUsers = await checkRes.json();

      if (existingUsers.length > 0) {
        Alert.alert("Xato", "Bu username band");
        return;
      }

      const newUser = {
        username,
        password,
        token: Math.random().toString(36).substring(2), 
      };

      const createRes = await fetch(`${API_URL}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
      });

      if (createRes.ok) {
        const createdUser = await createRes.json();
        await AsyncStorage.setItem("token", createdUser.token); 
        setUser(createdUser);
        Alert.alert("Success", "User muvaffaqiyatli ro‘yxatdan o‘tdi");
        navigation.navigate("Home");
      } else {
        Alert.alert("Xato", "User yaratishda xato yuz berdi");
      }
    } catch (error) {
      console.log("Register xato:", error);
      Alert.alert("Xato", "Server bilan bog‘lanib bo‘lmadi");
    }
  };

  return (
    <View style={{ padding: 20, marginTop: 100 }}>
      <Image
        source={require("../assets/login.png")}
        style={{ width: "100%", height: 180, marginBottom: 20 }}
      />
      <Text style={{ fontSize: 20, fontWeight: "700", marginBottom: 20 }}>
        Register
      </Text>

      <TextInput
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
        style={{ borderWidth: 1, borderRadius: 5, marginBottom: 10, padding: 8 }}
      />
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{ borderWidth: 1, borderRadius: 5, marginBottom: 10, padding: 8 }}
      />

      <Button title="Submit" onPress={handleRegister} />
    </View>
  );
}

import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import axios from "axios";
import { API_URL } from "../api/api";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function BookedSlots({ navigation, setUser }) {
  const [bookings, setBookings] = useState([]);
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem("user"); 
      setUser(null);
      navigation.navigate("Register");
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [bookRes, placeRes] = await Promise.all([
          axios.get(`${API_URL}/bookings`),
          axios.get(`${API_URL}/places`),
        ]);
        setBookings(bookRes.data);
        setPlaces(placeRes.data);
      } catch (err) {
        console.log("Xato:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const renderItem = ({ item }) => {
    const place = places.find((p) => p.id === item.placeId);

    return (
      <View style={styles.card}>
        <Text style={styles.name}>{place?.name || "Unknown Place"}</Text>
        <Text>Masofa: {place?.distanceKm || "-"} km</Text>
        <Text>Booked Slot: {item.slot || "not set"}</Text>
      </View>
    );
  };

  if (loading)
    return <ActivityIndicator size="large" style={{ flex: 1, justifyContent: "center" }} />;

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      {bookings.length === 0 ? (
        <Text style={styles.noBooking}>Hech qanday booking yo'q</Text>
      ) : (
        <>
          <Text style={styles.header}>Booked Slots</Text>
          <FlatList
            data={bookings}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderItem}
            contentContainerStyle={{ paddingBottom: 30 }}
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f9f9f9" },
  logoutButton: {
    alignSelf: "flex-end",
    padding: 10,
    backgroundColor: "#e53935",
    borderRadius: 8,
    marginBottom: 10,
  },
  logoutText: { color: "#fff", fontWeight: "bold" },
  header: { fontSize: 22, fontWeight: "bold", marginBottom: 16, textAlign: "center" },
  card: { backgroundColor: "#fff", padding: 15, borderRadius: 10, marginBottom: 12, elevation: 2 },
  name: { fontSize: 18, fontWeight: "bold", marginBottom: 6 },
  noBooking: { fontSize: 18, textAlign: "center", marginTop: 50, color: "#555" },
});

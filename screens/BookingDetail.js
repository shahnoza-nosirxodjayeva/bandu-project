import React, { useState } from "react";
import { View, Text, Button, StyleSheet, Alert, FlatList, TouchableOpacity } from "react-native";
import { API_URL } from "../api/api";
import axios from "axios";

export default function BookingDetail({ route, navigation }) {
  const { place } = route.params;
  const [loading, setLoading] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null);

  const handleBook = async () => {
    if (!selectedSlot) {
      Alert.alert("Xato", "Iltimos slot tanlang");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post(`${API_URL}/bookings`, {
        placeId: place.id,
        userId: "some-user-id",
        slot: selectedSlot,
      });
      if (res.status === 201) {
        Alert.alert("Success", `Booking muvaffaqiyatli: ${selectedSlot}`);
      }
    } catch (err) {
      console.log(err);
      Alert.alert("Xato", "Booking amalga oshmadi");
    } finally {
      setLoading(false);
    }
  };

  const renderSlot = ({ item }) => (
    <TouchableOpacity
      onPress={() => setSelectedSlot(item)}
      style={[
        styles.slotButton,
        selectedSlot === item && styles.slotSelected,
      ]}
    >
      <Text style={selectedSlot === item ? styles.slotTextSelected : styles.slotText}>
        {item}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.name}>{place.name}</Text>
        <Text style={styles.category}>{place.category}</Text>
        <Text>Masofa: {place.distanceKm} km</Text>
        <Text>Kutish: {place.avgWaitMin} daqiqa</Text>
        <Text>Rating: {place.rating}</Text>

        <Text style={styles.slotTitle}>Available Slots:</Text>
        <FlatList
          data={place.slots} 
          renderItem={renderSlot}
          keyExtractor={(item) => item}
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginVertical: 10 }}
        />

        <View style={styles.buttonContainer}>
          <Button
            title={loading ? "Booking..." : "Book"}
            onPress={handleBook}
            disabled={loading}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f2f2f2",
  },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  name: { fontSize: 22, fontWeight: "700", marginBottom: 10 },
  category: { fontSize: 16, color: "#555", marginBottom: 10 },
  slotTitle: { fontSize: 16, fontWeight: "600", marginTop: 15 },
  slotButton: {
    padding: 10,
    marginRight: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  slotSelected: { backgroundColor: "#4caf50", borderColor: "#4caf50" },
  slotText: { color: "#000" },
  slotTextSelected: { color: "#fff" },
  buttonContainer: { marginTop: 20, borderRadius: 8, overflow: "hidden" },
});

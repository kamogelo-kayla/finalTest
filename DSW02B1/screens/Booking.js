import React, { useState } from "react";
import { View, Text, Button, Alert, StyleSheet } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker"; // expo install it
import { db, auth } from "../../utils/firebase";
import { doc, collection, addDoc } from "firebase/firestore";

export default function Booking({ route, navigation }) {
  const { hotel } = route.params;
  const [inDate, setIn] = useState(new Date());
  const [outDate, setOut] = useState(new Date(Date.now() + 86400000));
  const [rooms, setRooms] = useState(1);

  const diff = Math.ceil((outDate - inDate) / 86400000);
  const total = diff * hotel.price * rooms;

  const submit = async () => {
    if (diff < 1) return Alert.alert("Check-out must be after check-in");
    try {
      await addDoc(collection(db, "users", auth.currentUser.uid, "bookings"), {
        hotelId: hotel.id,
        hotelName: hotel.name,
        in: inDate,
        out: outDate,
        rooms,
        total,
        createdAt: new Date(),
      });
      Alert.alert("Success!", `Booking confirmed. Total $${total}`);
      navigation.popToTop();
    } catch (e) {
      Alert.alert("Booking error", e.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Book {hotel.name}</Text>
      <Text>Check-in</Text>
      <DateTimePicker value={inDate} onChange={(_, d) => setIn(d || inDate)} />
      <Text>Check-out</Text>
      <DateTimePicker value={outDate} onChange={(_, d) => setOut(d || outDate)} />
      <Text>Rooms: {rooms}</Text>
      <Button title="+" onPress={() => setRooms((r) => r + 1)} />
      <Button title="-" onPress={() => setRooms((r) => Math.max(1, r - 1))} />
      <Text style={styles.total}>Total: ${total}</Text>
      <Button title="Confirm Booking" onPress={submit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  total: { fontSize: 18, fontWeight: "600", marginVertical: 10 },
});
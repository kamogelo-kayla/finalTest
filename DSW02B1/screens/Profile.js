import React, { useEffect, useState } from "react";
import { View, Text, Button, FlatList, StyleSheet } from "react-native";
import { auth, db } from "../../utils/firebase";
import { signOut } from "firebase/auth";
import { collection, onSnapshot } from "firebase/firestore";

export default function Profile({ navigation }) {
  const [bookings, setBookings] = useState([]);
  const user = auth.currentUser;

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "users", user.uid, "bookings"), (snap) =>
      setBookings(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    );
    return unsub;
  }, []);

  const logout = async () => {
    await signOut(auth);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.name}>{user.displayName || "Anonymous"}</Text>
      <Text>{user.email}</Text>
      <Button title="Edit Profile" onPress={() => {}} />
      <Button title="Logout" onPress={logout} />
      <Text style={styles.sec}>My Bookings</Text>
      <FlatList
        data={bookings}
        keyExtractor={(b) => b.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.hotel}>{item.hotelName}</Text>
            <Text>
              {item.in.toDate().toDateString()} → {item.out.toDate().toDateString()}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  name: { fontSize: 22, fontWeight: "bold" },
  sec: { fontSize: 18, fontWeight: "bold", marginTop: 20 },
  card: { backgroundColor: "#fff", padding: 12, borderRadius: 8, marginBottom: 8 },
  hotel: { fontWeight: "600" },
});
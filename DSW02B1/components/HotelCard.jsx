import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

export default function HotelCard({ hotel, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>
      <Image source={hotel.img} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>{hotel.name}</Text>
        <Text style={styles.loc}>{hotel.location}</Text>
        <Text style={styles.price}>${hotel.price} / night</Text>
        <Text style={styles.stars}>⭐ {hotel.stars}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: "row", backgroundColor: "#fff", marginBottom: 12, borderRadius: 8, overflow: "hidden" },
  image: { width: 100, height: 100 },
  info: { padding: 10, flex: 1 },
  name: { fontWeight: "bold", fontSize: 16 },
  loc: { color: "#555" },
  price: { marginTop: 4, fontWeight: "600" },
  stars: { position: "absolute", right: 10, top: 10 },
});
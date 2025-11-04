import React, { useState } from "react";
import { View, Text, Image, Button, StyleSheet } from "react-native";
import AddReview from "./AddReview";
import ReviewItem from "../components/ReviewItem";

export default function HotelDetails({ route, navigation }) {
  const { hotel } = route.params;
  const [reviews, setReviews] = useState([
    { id: "1", user: "Albert Flores", stars: 5, text: "Amazing stay, right on the beach!" },
    { id: "2", user: "Jenny Kay", stars: 4, text: "Clean rooms, helpful staff." },
  ]);

  return (
    <View style={styles.container}>
      <Image source={hotel.img} style={styles.image} />
      <Text style={styles.title}>{hotel.name}</Text>
      <Text style={styles.sub}>
        {hotel.location} · ⭐ {hotel.stars} · ${hotel.price} / night
      </Text>

      <Button
        title="Book Now"
        onPress={() => navigation.navigate("Booking", { hotel })}
      />

      <Text style={styles.sec}>Reviews</Text>
      {reviews.map((r) => (
        <ReviewItem key={r.id} review={r} />
      ))}

      <AddReview onAdd={(rev) => setReviews([rev, ...reviews])} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  image: { width: "100%", height: 200, borderRadius: 8 },
  title: { fontSize: 24, fontWeight: "bold", marginTop: 10 },
  sub: { fontSize: 16, color: "#555", marginBottom: 10 },
  sec: { fontSize: 18, fontWeight: "bold", marginTop: 15 },
});
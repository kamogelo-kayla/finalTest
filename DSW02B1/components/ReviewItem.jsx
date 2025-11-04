import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function ReviewItem({ review }) {
  return (
    <View style={styles.card}>
      <Text style={styles.user}>
        {review.user} · ⭐ {review.stars}
      </Text>
      <Text>{review.text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: "#f2f2f2", padding: 10, borderRadius: 6, marginBottom: 6 },
  user: { fontWeight: "600" },
});
import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet } from "react-native";

export default function AddReview({ onAdd }) {
  const [stars, setStars] = useState(5);
  const [text, setText] = useState("");

  const submit = () => {
    onAdd({ id: Date.now(), user: "You", stars, text });
    setText("");
  };

  return (
    <View style={styles.row}>
      <TextInput
        style={styles.input}
        placeholder="Write a review…"
        value={text}
        onChangeText={setText}
      />
      <Button title={`⭐${stars}`} onPress={() => setStars((s) => (s % 5) + 1)} />
      <Button title="Post" onPress={submit} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", marginTop: 8 },
  input: { flex: 1, borderWidth: 1, borderColor: "#ccc", borderRadius: 6, padding: 8 },
});
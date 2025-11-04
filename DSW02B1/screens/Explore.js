import React, { useEffect, useState } from "react";
import { View, FlatList, StyleSheet } from "react-native";
import HotelCard from "../components/HotelCard";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../utils/firebase";

const sample = [
  { id: "1", name: "Double Six Luxury", location: "Seminyak", stars: 4.9, price: 35, img: require("../../assets/images/hotel1.jpg") },
  { id: "2", name: "Pullman Legian", location: "Legian", stars: 4.7, price: 40, img: require("../../assets/images/hotel2.jpg") },
  { id: "3", name: "Seven Tower", location: "Nusa Penida", stars: 4.6, price: 30, img: require("../../assets/images/hotel3.jpg") },
];

export default function Explore({ navigation }) {
  const [hotels, setHotels] = useState(sample);

  return (
    <View style={styles.container}>
      <FlatList
        data={hotels}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <HotelCard
            hotel={item}
            onPress={() => navigation.navigate("HotelDetails", { hotel: item })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
});
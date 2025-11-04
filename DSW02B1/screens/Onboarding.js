import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Swiper from "react-native-swiper"; 


export default function Onboarding({ onDone }) {
  const finish = async () => {
    await AsyncStorage.setItem("onboarded", "true");
    onDone();
  };

  return (
    <Swiper>
      {slides.map((s, i) => (
        <View style={styles.slide} key={i}>
          <Image source={s.img} style={styles.image} />
          <Text style={styles.title}>{s.title}</Text>
          <Text style={styles.text}>{s.text}</Text>
          {i === slides.length - 1 && (
            <TouchableOpacity onPress={finish} style={styles.btn}>
              <Text style={styles.btnTxt}>Get Started</Text>
            </TouchableOpacity>
          )}
        </View>
      ))}
    </Swiper>
  );
}

const styles = StyleSheet.create({
  slide: { flex: 1, alignItems: "center", justifyContent: "center" },
  image: { width: 300, height: 300, resizeMode: "contain" },
  title: { fontSize: 24, marginVertical: 10 },
  text: { fontSize: 16, color: "#555", textAlign: "center", paddingHorizontal: 40 },
  btn: { backgroundColor: "#6200ee", padding: 15, borderRadius: 8, marginTop: 30 },
  btnTxt: { color: "#fff", fontWeight: "bold" },
});
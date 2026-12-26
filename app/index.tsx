import React from "react";
import { View, Text } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Btn } from "../components/UI";
import { C } from "../constants/theme";
export default function Welcome() {
  return (
    <LinearGradient
      colors={["#DDEBFF", "#F7FAFF", "#071B45"]}
      style={{
        flex: 1,
        justifyContent: "space-between",
        padding: 28,
        paddingTop: 100,
        paddingBottom: 55,
      }}
    >
      <View style={{ alignItems: "center" }}>
        <View
          style={{ backgroundColor: C.navy, padding: 22, borderRadius: 25 }}
        >
          <Ionicons name="shield-checkmark" color="#fff" size={50} />
        </View>
        <Text
          style={{
            fontSize: 30,
            fontWeight: "900",
            color: C.navy,
            marginTop: 18,
          }}
        >
          GatiRakshak <Text style={{ color: C.blue }}>AI</Text>
        </Text>
        <Text style={{ color: C.navy, marginTop: 8 }}>
          Detect Risk. Control Speed. Save Lives.
        </Text>
      </View>
      <View>
        <Btn title="Get Started →" onPress={() => router.replace("/login")} />
        <Btn
          title="Explore Demo"
          outline
          onPress={() => router.replace("/(tabs)/home")}
        />
        <Text style={{ color: "#fff", textAlign: "center", marginTop: 20 }}>
          Safer Roads, Stronger India
        </Text>
      </View>
    </LinearGradient>
  );
}

import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import Ex01 from "@/app/(tabs)/Ex01";
import Ex02 from "@/app/(tabs)/Ex02";
import Ex03 from "@/app/(tabs)/Ex03";
import Ex04 from "@/app/(tabs)/Ex04";
import Ex05 from "@/app/(tabs)/Ex05";
import Ex06 from "@/app/(tabs)/Ex06";
import Ex08 from "@/app/(tabs)/Ex08";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.section}><Ex01 /></View>
        <View style={styles.section}><Ex02 /></View>
        <View style={styles.section}><Ex03 /></View>
        <View style={styles.section}><Ex04 /></View>
        <View style={styles.section}><Ex05 /></View>
        <View style={styles.section}><Ex06 /></View>
        <View style={styles.section}><Ex08 /></View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f0f0",
  },
  scrollContent: {
    padding: 10,
  },
  section: {
    marginBottom: 20,
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 10,
    elevation: 3,
  },
});

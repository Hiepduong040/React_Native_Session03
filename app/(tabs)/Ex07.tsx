import React from "react";
import { Text, View, StyleSheet } from "react-native";
import { COLORS, CONTAINER_STYLES } from "./styles/GlobalStyles";

export default function Ex07() {
  return (
    <View style={CONTAINER_STYLES.container}>
      <Text style={styles.text}>
        Đã tạo global styles trong folder styles/GlobalStyles.ts
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  text: {
    color: COLORS.text,  
    fontSize: 16,
  },
});

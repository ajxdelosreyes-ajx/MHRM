import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function PaymentScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Payment</Text>
      <Text style={styles.body}>Manage your payment preferences here.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  title: { fontSize: 20, fontWeight: "800", marginBottom: 6 },
  body: { fontSize: 16, color: "#111827", lineHeight: 22 },
});

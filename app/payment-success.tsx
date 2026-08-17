import { useEffect, useMemo, useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { onAuthStateChanged } from "firebase/auth";

import { auth } from "@/lib/firebase";
import { getDatabase, onValue, ref } from "firebase/database";

export default function PaymentSuccessScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ external_id?: string }>();
  const externalId = params.external_id ? String(params.external_id) : "(none)";

  const [status, setStatus] = useState<"checking" | "active" | "pending" | "failed">("checking");
  const [authReady, setAuthReady] = useState(false);
  const [uid, setUid] = useState<string | null>(null);
  const [payment, setPayment] = useState(false);
  const [subscriptionEnd, setSubscriptionEnd] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUid(user?.uid ?? null);
      setAuthReady(true);
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!authReady) {
      return;
    }

    if (!uid) {
      setStatus("failed");
      setPayment(false);
      setSubscriptionEnd(null);
      return;
    }

    const userRef = ref(getDatabase(auth.app), `users/${uid}`);
    const off = onValue(userRef, (snap) => {
      const value = snap.val() ?? {};
      const paymentFlag = !!value.payment;
      const subscriptionEndValue = value.subscription_end ? String(value.subscription_end) : null;
      const subscriptionEndDate = subscriptionEndValue ? new Date(subscriptionEndValue) : null;
      const activeSubscription = paymentFlag && subscriptionEndDate ? subscriptionEndDate >= new Date() : false;

      setPayment(paymentFlag);
      setSubscriptionEnd(subscriptionEndValue);

      if (activeSubscription) {
        setStatus("active");
      } else if (paymentFlag) {
        setStatus("pending");
      } else {
        setStatus("failed");
      }
    });

    return () => off();
  }, [authReady, uid]);

  const message = useMemo(() => {
    switch (status) {
      case "active":
        return "Your Pro plan is active. Thank you for upgrading!";
      case "pending":
        return "Payment is received, and we are confirming it now. Please wait a moment.";
      case "failed":
        return "We could not verify your payment. Please try again or check your transaction.";
      default:
        return "Checking payment status...";
    }
  }, [status]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Payment Status</Text>
      <Text style={styles.message}>{message}</Text>

      {status === "checking" ? (
        <ActivityIndicator size="large" color="#4F46E5" style={{ marginTop: 24 }} />
      ) : null}

      <Pressable style={styles.button} onPress={() => router.push("/plans")}> 
        <Text style={styles.buttonText}>Go to Plans</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: "#F3F4F6",
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 14,
    textAlign: "center",
  },
  message: {
    fontSize: 16,
    color: "#374151",
    textAlign: "center",
    lineHeight: 22,
  },
  button: {
    marginTop: 28,
    backgroundColor: "#4F46E5",
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderRadius: 14,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 15,
  },
});
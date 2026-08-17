import React from "react";
import { Pressable, View } from "react-native";

import { ThemedText } from "@/components/ThemedText";
import { styles } from "@/app/(tabs)/style";

type DashboardActionsProps = {
  isPaidPlan: boolean;
  used: number;
  limit: number;
  plansCount: number;
  onCreate: () => void;
};

export default function DashboardActions({
  isPaidPlan,
  used,
  limit,
  plansCount,
  onCreate,
}: DashboardActionsProps) {
  return (
    <View style={styles.actions}>
      <Pressable
        style={[styles.actionBtn, { backgroundColor: "#4F46E5" }]}
        onPress={onCreate}
      >
        <ThemedText style={styles.actionText}>
          Create a Budget Plan
        </ThemedText>
      </Pressable>

      <View style={styles.limitPill}>
        <ThemedText style={styles.limitText}>
          {isPaidPlan ? `${used}` : `${plansCount}/${limit}`}
        </ThemedText>

        <ThemedText style={styles.limitSubText}>
          {isPaidPlan ? "Plans on Pro" : "Plans used"}
        </ThemedText>
      </View>
    </View>
  );
}
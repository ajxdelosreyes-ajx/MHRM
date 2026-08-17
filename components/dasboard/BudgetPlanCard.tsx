import React from "react";
import { Pressable, View } from "react-native";

import { ThemedText } from "@/components/ThemedText";
import { styles } from "@/app/(tabs)/style";

type BudgetPlan = {
  id: string;
  budget_name: string;
  budget_period: string;
  budget_income?: number;
  budget_target?: number;
};

type BudgetPlanCardProps = {
  item: BudgetPlan;
  formatCurrency: (value?: number) => string;
  onPress: () => void;
  onLongPress: () => void;
};

export default function BudgetPlanCard({
  item,
  formatCurrency,
  onPress,
  onLongPress,
}: BudgetPlanCardProps) {
  const incomeNum = item.budget_income ?? 0;
  const targetNum = item.budget_target ?? 0;

  const plannedSavings =
    incomeNum && targetNum ? incomeNum - targetNum : undefined;

  return (
    <Pressable
      style={styles.planItem}
      onPress={onPress}
      onLongPress={onLongPress}
      delayLongPress={300}
    >
      <View style={styles.planRow}>
        <View style={{ flex: 1 }}>
          <ThemedText style={styles.planTitle}>
            {item.budget_name}
          </ThemedText>

          <ThemedText style={styles.planPeriod}>
            {item.budget_period}
          </ThemedText>

          {(incomeNum || targetNum) && (
            <View style={styles.planMetaRow}>
              <ThemedText style={styles.planMetaText}>
                Target: {formatCurrency(targetNum)}
              </ThemedText>

              <ThemedText style={styles.planMetaDot}>•</ThemedText>

              <ThemedText style={styles.planMetaText}>
                Planned savings:{" "}
                {plannedSavings !== undefined
                  ? formatCurrency(plannedSavings)
                  : "—"}
              </ThemedText>
            </View>
          )}
        </View>
      </View>
    </Pressable>
  );
}
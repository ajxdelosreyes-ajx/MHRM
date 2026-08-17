import React from "react";
import { View } from "react-native";

import { ThemedText } from "@/components/ThemedText";
import { styles } from "@/app/(tabs)/style";

type HeroHeaderProps = {
  userName: string | null;
  planLabel: string;
  isPaidPlan: boolean;
  used: number;
  limit: number;
  remaining: number;
};

export default function HeroHeader({
  userName,
  planLabel,
  isPaidPlan,
  used,
  limit,
  remaining,
}: HeroHeaderProps) {
  return (
    <View style={styles.heroWrapper}>
      <View style={styles.heroCard}>
        <ThemedText style={styles.heroLabel}>
          Budget Overview
        </ThemedText>

        <ThemedText style={styles.heroGreeting}>
          Welcome back{userName ? `, ${userName}` : ""}
        </ThemedText>

        <ThemedText style={styles.heroSubtitle}>
          Stay on top of your spending and keep each plan under control.
        </ThemedText>

        <View style={styles.heroChipsRow}>
          <View
            style={[
              styles.heroChip,
              isPaidPlan ? styles.heroChipPro : styles.heroChipBasic,
            ]}
          >
            <ThemedText style={styles.heroChipLabel}>
              Plan
            </ThemedText>

            <ThemedText style={styles.heroChipValue}>
              {planLabel}
            </ThemedText>
          </View>

          <View style={styles.heroChip}>
            <ThemedText style={styles.heroChipLabel}>
              {isPaidPlan ? "Budget plans" : "Budget slots"}
            </ThemedText>

            {isPaidPlan ? (
              <>
                <ThemedText style={styles.heroChipValue}>
                  {used} active
                </ThemedText>

                <ThemedText style={styles.heroChipHint}>
                  Unlimited budgets on Pro
                </ThemedText>
              </>
            ) : (
              <>
                <ThemedText style={styles.heroChipValue}>
                  {used}/{limit}
                </ThemedText>

                <ThemedText style={styles.heroChipHint}>
                  {remaining > 0
                    ? `${remaining} remaining on your trial`
                    : "Limit reached"}
                </ThemedText>
              </>
            )}
          </View>
        </View>
      </View>
    </View>
  );
}
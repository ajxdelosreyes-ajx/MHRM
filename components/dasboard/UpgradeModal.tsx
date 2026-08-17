import React from "react";
import { Modal, Pressable, View } from "react-native";

import { ThemedText } from "@/components/ThemedText";
import { styles } from "@/app/(tabs)/style";

type UpgradeModalProps = {
  visible: boolean;
  limit: number;
  onUpgrade: () => void;
  onClose: () => void;
};

export default function UpgradeModal({
  visible,
  limit,
  onUpgrade,
  onClose,
}: UpgradeModalProps) {
  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.upgradeOverlay}>
        <View style={styles.upgradeCard}>
          <ThemedText style={styles.upgradeTitle}>
            Upgrade your plan
          </ThemedText>

          <ThemedText style={styles.upgradeText}>
            You've reached the free limit of {limit} budget plans. Upgrade to
            unlock unlimited budgets, deeper insights, and more control over
            your spending.
          </ThemedText>

          <View style={styles.upgradeBadgeRow}>
            <View style={styles.upgradeBadge}>
              <ThemedText style={styles.upgradeBadgeText}>
                Unlimited plans
              </ThemedText>
            </View>

            <View style={styles.upgradeBadge}>
              <ThemedText style={styles.upgradeBadgeText}>
                Deeper insights
              </ThemedText>
            </View>

            <View style={styles.upgradeBadge}>
              <ThemedText style={styles.upgradeBadgeText}>
                Priority support
              </ThemedText>
            </View>
          </View>

          <View style={styles.upgradeActions}>
            <Pressable
              style={[styles.upgradeBtn, styles.upgradePrimary]}
              onPress={onUpgrade}
            >
              <ThemedText style={styles.upgradeBtnText}>
                Go to plans page
              </ThemedText>
            </Pressable>

            <Pressable
              style={[styles.upgradeBtn, styles.upgradeGhost]}
              onPress={onClose}
            >
              <ThemedText
                style={[styles.upgradeBtnText, { color: "#111827" }]}
              >
                Not now
              </ThemedText>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}
import React, { JSX } from "react";
import { ActivityIndicator, FlatList, View } from "react-native";

import { ThemedText } from "@/components/ThemedText";
import { styles } from "@/app/(tabs)/style";

type BudgetListProps = {
  plans: any[];
  loadingPlans: boolean;
  renderItem: ({ item }: any) => JSX.Element;
};

export default function BudgetList({
  plans,
  loadingPlans,
  renderItem,
}: BudgetListProps) {
  return (
    <View style={styles.listBox}>
      <View style={styles.listHeaderRow}>
        <ThemedText style={styles.sectionTitle}>
          Budget Plans
        </ThemedText>

        <ThemedText style={styles.sectionHint}>
          Tap to view • Hold for actions
        </ThemedText>
      </View>

      {loadingPlans ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList
          data={plans}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          ItemSeparatorComponent={() => (
            <View style={styles.separator} />
          )}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}
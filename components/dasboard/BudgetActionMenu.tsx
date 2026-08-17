import React from "react";
import { Modal, Pressable, View } from "react-native";

import { ThemedText } from "@/components/ThemedText";
import { styles } from "@/app/(tabs)/style";

type BudgetActionMenuProps = {
  visible: boolean;
  selectedPlan: any;
  onClose: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onAddExpense: () => void;
};

export default function BudgetActionMenu({
  visible,
  selectedPlan,
  onClose,
  onEdit,
  onDelete,
  onAddExpense,
}: BudgetActionMenuProps) {
  return (
    <Modal transparent visible={visible} animationType="fade">
      <Pressable style={styles.modalOverlay} onPress={onClose}>
        <View style={styles.actionsSheet}>
          <ThemedText style={styles.actionsSheetTitle}>
            {selectedPlan?.budget_name ?? "Budget actions"}
          </ThemedText>

          <Pressable
            style={styles.actionsItem}
            onPress={onEdit}
          >
            <ThemedText style={styles.actionsItemText}>
              ✏️ Edit
            </ThemedText>
          </Pressable>

          <Pressable
            style={styles.actionsItem}
            onPress={onDelete}
          >
            <ThemedText
              style={[styles.actionsItemText, { color: "#DC2626" }]}
            >
              🗑 Delete
            </ThemedText>
          </Pressable>

          <Pressable
            style={styles.actionsItem}
            onPress={onAddExpense}
          >
            <ThemedText style={styles.actionsItemText}>
              ➕ Add expense
            </ThemedText>
          </Pressable>
        </View>
      </Pressable>
    </Modal>
  );
}
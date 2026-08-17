import React from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  TextInput,
  View,
} from "react-native";

import { Calendar } from "react-native-calendars";

import { ThemedText } from "@/components/ThemedText";
import { styles } from "@/app/(tabs)/style";

type BudgetModalProps = {
  visible: boolean;
  editMode: boolean;

  budgetName: string;
  setBudgetName: (value: string) => void;

  budgetIncome: string;
  setBudgetIncome: (value: string) => void;

  budgetTarget: string;
  setBudgetTarget: (value: string) => void;

  startDate: string | null;
  endDate: string | null;

  markedDates: any;
  onDayPress: (day: any) => void;
  clearRange: () => void;

  plannedSavingsPreview: number | null;
  formatCurrency: (value?: number) => string;

  onCancel: () => void;
  onSave: () => void;
};

export default function BudgetModal({
  visible,
  editMode,
  budgetName,
  setBudgetName,
  budgetIncome,
  setBudgetIncome,
  budgetTarget,
  setBudgetTarget,
  startDate,
  endDate,
  markedDates,
  onDayPress,
  clearRange,
  plannedSavingsPreview,
  formatCurrency,
  onCancel,
  onSave,
}: BudgetModalProps) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.modalOverlay}>
        <View style={styles.modalCard}>
          <ThemedText style={styles.modalTitle}>
            {editMode ? "Edit Budget Plan" : "Create Budget Plan"}
          </ThemedText>

          <ScrollView showsVerticalScrollIndicator={false}>
            <View>
              <ThemedText style={styles.inputLabel}>
                Budget Name
              </ThemedText>

              <TextInput
                style={styles.input}
                value={budgetName}
                onChangeText={setBudgetName}
                placeholder="e.g. Monthly Budget"
              />
            </View>

            <View style={{ marginTop: 12 }}>
              <ThemedText style={styles.inputLabel}>
                Monthly Income
              </ThemedText>

              <TextInput
                style={styles.input}
                value={budgetIncome}
                onChangeText={setBudgetIncome}
                keyboardType="numeric"
              />
            </View>

            <View style={{ marginTop: 12 }}>
              <ThemedText style={styles.inputLabel}>
                Target Budget
              </ThemedText>

              <TextInput
                style={styles.input}
                value={budgetTarget}
                onChangeText={setBudgetTarget}
                keyboardType="numeric"
              />
            </View>

            <View style={{ marginTop: 16 }}>
              <View style={styles.rangeHeader}>
                <ThemedText style={styles.rangeText}>
                  {startDate && endDate
                    ? `${startDate} → ${endDate}`
                    : "Select date range"}
                </ThemedText>

                <Pressable
                  style={styles.clearBtn}
                  onPress={clearRange}
                >
                  <ThemedText style={styles.clearBtnText}>
                    Clear
                  </ThemedText>
                </Pressable>
              </View>

              <Calendar
                markingType="period"
                markedDates={markedDates}
                onDayPress={onDayPress}
              />
            </View>

            {plannedSavingsPreview !== null && (
              <View style={{ marginTop: 16 }}>
                <ThemedText>
                  Planned Savings:{" "}
                  {formatCurrency(plannedSavingsPreview)}
                </ThemedText>
              </View>
            )}
          </ScrollView>

          <View style={styles.modalActions}>
            <Pressable
              style={[styles.modalBtn, styles.btnLight]}
              onPress={onCancel}
            >
              <ThemedText>Cancel</ThemedText>
            </Pressable>

            <Pressable
              style={[styles.modalBtn, styles.btnPrimary]}
              onPress={onSave}
            >
              <ThemedText style={styles.modalBtnText}>
                {editMode ? "Update" : "Save"}
              </ThemedText>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}
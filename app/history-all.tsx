import { useEffect, useMemo, useState } from "react";
import { FlatList, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { styles } from "./(tabs)/style";

import { auth } from "@/lib/firebase";
import { getDatabase, onValue, ref } from "firebase/database";

interface ExpenseHistory {
  id: string;
  budgetId: string;
  merchant: string;
  category: string;
  total: number;
  createdAt: number;
  monthKey: string;
  dayKey: string;
}

export default function HistoryAllScreen() {
  const router = useRouter();
  const [expenses, setExpenses] = useState<ExpenseHistory[]>([]);
  const [years, setYears] = useState<number[]>([]);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [showYears, setShowYears] = useState(false);

  useEffect(() => {
    const uid = auth.currentUser?.uid;
    if (!uid) return;

    const db = getDatabase();
    const expensesRef = ref(db, `expenses/${uid}`);

    const unsubscribe = onValue(expensesRef, (snapshot) => {
      if (!snapshot.exists()) {
        setExpenses([]);
        setYears([new Date().getFullYear()]);
        return;
      }

      const data = snapshot.val();
      const list: ExpenseHistory[] = [];

      Object.entries(data).forEach(([budgetId, budget]: any) => {
        Object.entries(budget).forEach(([expenseId, expense]: any) => {
          list.push({
            id: expenseId,
            budgetId,
            merchant: expense.merchant ?? "",
            category: expense.category ?? "",
            total: Number(expense.total ?? 0),
            createdAt: Number(expense.createdAt ?? 0),
            monthKey: expense.monthKey ?? "",
            dayKey: expense.dayKey ?? "",
          });
        });
      });

      list.sort((a, b) => b.createdAt - a.createdAt);
      setExpenses(list);

      const availableYears = [
        ...new Set(
          list
            .filter((x) => x.monthKey)
            .map((x) => Number(x.monthKey.substring(0, 4)))
        ),
      ].sort((a, b) => b - a);

      setYears(availableYears.length ? availableYears : [new Date().getFullYear()]);
      if (availableYears.length) {
        setSelectedYear(availableYears[0]);
      }
    });

    return () => unsubscribe();
  }, []);

  const filteredExpenses = useMemo(
    () =>
      expenses.filter((expense) =>
        expense.monthKey.startsWith(selectedYear.toString())
      ),
    [expenses, selectedYear]
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <ThemedView style={styles.container}>
        <ThemedView style={styles.mainCard}>
          <ThemedView style={[styles.listHeaderRow, { marginBottom: 16 }]}>            
            <Pressable onPress={() => router.back()}>
              <ThemedText
                style={{
                  color: "#4F46E5",
                  fontWeight: "700",
                }}
              >
                Back
              </ThemedText>
            </Pressable>

            <ThemedText style={styles.sectionTitle}>Expense History</ThemedText>
            <ThemedText style={styles.sectionHint}>
              {filteredExpenses.length} records
            </ThemedText>
          </ThemedView>

          <FlatList
            data={filteredExpenses}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            ItemSeparatorComponent={() => (
              <ThemedView style={styles.separator} />
            )}
            ListEmptyComponent={() => (
              <ThemedView
                style={{
                  paddingVertical: 40,
                  alignItems: "center",
                }}
              >
                <Ionicons
                  name="receipt-outline"
                  size={48}
                  color="#9CA3AF"
                />

                <ThemedText
                  style={{
                    marginTop: 12,
                    color: "#6B7280",
                    fontSize: 15,
                  }}
                >
                  No expenses found.
                </ThemedText>
              </ThemedView>
            )}
            renderItem={({ item }) => (
              <ThemedView style={styles.planItem}>
                <ThemedView style={styles.planRow}>
                  <Ionicons
                    name="wallet-outline"
                    size={22}
                    color="#4F46E5"
                  />

                  <ThemedView style={{ flex: 1 }}>
                    <ThemedText style={styles.planTitle}>
                      {item.merchant || "Unknown Merchant"}
                    </ThemedText>

                    <ThemedText style={styles.planPeriod}>
                      {item.category}
                    </ThemedText>

                    <ThemedView style={styles.planMetaRow}>
                      <ThemedText style={styles.planMetaText}>
                        {new Date(item.createdAt).toLocaleDateString()}
                      </ThemedText>

                      <ThemedText style={styles.planMetaDot}>•</ThemedText>

                      <ThemedText style={styles.planMetaText}>
                        {new Date(item.createdAt).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </ThemedText>
                    </ThemedView>
                  </ThemedView>

                  <ThemedText
                    style={{
                      fontSize: 16,
                      fontWeight: "700",
                      color: "#DC2626",
                    }}
                  >
                    ₱{item.total.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </ThemedText>
                </ThemedView>
              </ThemedView>
            )}
          />
        </ThemedView>
      </ThemedView>
    </SafeAreaView>
  );
}

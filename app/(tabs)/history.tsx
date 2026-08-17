import { useEffect, useMemo, useState } from "react";
import { FlatList, Modal, Pressable, ScrollView, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { styles } from "./style";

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

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export default function HistoryScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const [expenses, setExpenses] = useState<ExpenseHistory[]>([]);
  const [years, setYears] = useState<number[]>([]);
  const [selectedYear, setSelectedYear] = useState(
    new Date().getFullYear()
  );
  const [showYears, setShowYears] = useState(false);
  const [selectedMonthIndex, setSelectedMonthIndex] = useState<number | null>(null);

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

      setYears(
        availableYears.length
          ? availableYears
          : [new Date().getFullYear()]
      );

      if (availableYears.length) {
        setSelectedYear(availableYears[0]);
      }
    });

    return () => unsubscribe();
  }, []);

  const filteredExpenses = useMemo(() => {
    return expenses.filter((expense) =>
      expense.monthKey.startsWith(selectedYear.toString())
    );
  }, [expenses, selectedYear]);

  const previewExpenses = useMemo(
    () => filteredExpenses.slice(0, 4),
    [filteredExpenses]
  );

  const previewRows = useMemo(
    () => [
      ...previewExpenses,
      ...Array(Math.max(0, 4 - previewExpenses.length)).fill(null),
    ],
    [previewExpenses]
  );

  const totalExpenses = useMemo(() => {
    return filteredExpenses.reduce(
      (sum, expense) => sum + expense.total,
      0
    );
  }, [filteredExpenses]);

  const averageExpense = useMemo(() => {
    if (!filteredExpenses.length) return 0;

    return totalExpenses / filteredExpenses.length;
  }, [filteredExpenses, totalExpenses]);

  const monthTotals = useMemo(() => {
    const totals = Array(12).fill(0);

    filteredExpenses.forEach((expense) => {
      const month = Number(expense.monthKey.split("-")[1]) - 1;

      if (month >= 0 && month <= 11) {
        totals[month] += expense.total;
      }
    });

    return totals;
  }, [filteredExpenses]);

  const roundedMax = useMemo(() => {
    const max = Math.max(...monthTotals, 0);
    if (max <= 0) return 0;

    const magnitude = Math.pow(10, Math.floor(Math.log10(max)));
    const step = magnitude >= 1000 ? 1000 : 100;

    return Math.ceil(max / step) * step;
  }, [monthTotals]);

  const barWidth = Math.min(
    18,
    Math.max(10, (width - 64) / MONTHS.length - 4)
  );

  const selectedMonthLabel =
    selectedMonthIndex !== null ? MONTHS[selectedMonthIndex] : null;

  const selectedMonthExpenses = useMemo(() => {
    if (selectedMonthIndex === null) return [];

    const monthNumber = selectedMonthIndex + 1;
    const paddedMonth = String(monthNumber).padStart(2, "0");

    return filteredExpenses.filter((expense) =>
      expense.monthKey.startsWith(`${selectedYear}-${paddedMonth}`)
    );
  }, [filteredExpenses, selectedMonthIndex, selectedYear]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 24 }}
      >
        <Pressable
          style={styles.limitPill}
          onPress={() => setShowYears(!showYears)}
        >
          <ThemedText style={styles.limitText}>
            {selectedYear} ▼
          </ThemedText>

          <ThemedText style={styles.limitSubText}>
            Select Year
          </ThemedText>
        </Pressable>

        {showYears && (
          <ThemedView
            style={{
              backgroundColor: "#FFF",
              marginTop: 10,
              marginBottom: 14,
              borderRadius: 12,
              borderWidth: 1,
              borderColor: "#E5E7EB",
            }}
          >
            {years.map((year) => (
              <Pressable
                key={year}
                onPress={() => {
                  setSelectedYear(year);
                  setShowYears(false);
                }}
                style={{
                  paddingVertical: 14,
                  paddingHorizontal: 16,
                  borderBottomWidth: 1,
                  borderBottomColor: "#F3F4F6",
                }}
              >
                <ThemedText>{year}</ThemedText>
              </Pressable>
            ))}
          </ThemedView>
        )}

        <ThemedView style={styles.heroWrapper}>
          <ThemedView style={styles.heroCard}>
            <ThemedText style={styles.heroLabel}>
              TOTAL EXPENSES
            </ThemedText>

            <ThemedText style={styles.heroGreeting}>
              ₱{totalExpenses.toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </ThemedText>

            <ThemedText style={styles.heroSubtitle}>
              {filteredExpenses.length} Transactions
            </ThemedText>

            <ThemedView style={styles.heroChipsRow}>
              <ThemedView
                style={[
                  styles.heroChip,
                  styles.heroChipBasic,
                ]}
              >
                <ThemedText style={styles.heroChipLabel}>
                  Average
                </ThemedText>

                <ThemedText style={styles.heroChipValue}>
                  ₱
                  {averageExpense.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </ThemedText>
              </ThemedView>

              <ThemedView
                style={[
                  styles.heroChip,
                  styles.heroChipPro,
                ]}
              >
                <ThemedText style={styles.heroChipLabel}>
                  Highest Month
                </ThemedText>

                <ThemedText style={styles.heroChipValue}>
                  {
                    MONTHS[
                      monthTotals.indexOf(
                        Math.max(...monthTotals)
                      )
                    ]
                  }
                </ThemedText>
              </ThemedView>
            </ThemedView>
          </ThemedView>
        </ThemedView>

        <ThemedView
          style={[
            styles.mainCard,
            {
              marginTop: 16,
            },
          ]}
        >
          <ThemedView style={styles.listHeaderRow}>
            <ThemedText style={styles.sectionTitle}>
              Monthly Expenses
            </ThemedText>

            <ThemedText style={styles.sectionHint}>
              {selectedYear}
            </ThemedText>
          </ThemedView>

          <ThemedView
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: 8,
            }}
          >
            <ThemedText style={styles.planMetaText}>
              {roundedMax > 0 ? `Top ${roundedMax.toLocaleString()}` : ""}
            </ThemedText>
            <ThemedText style={[styles.planMetaText, { fontWeight: "700" }]}>Monthly trend</ThemedText>
          </ThemedView>

          <ThemedView
            style={{
              flexDirection: "row",
              alignItems: "flex-end",
              marginTop: 12,
            }}
          >
            

            <ThemedView
              style={{
                flex: 1,
                flexDirection: "row",
                alignItems: "flex-end",
                justifyContent: "space-between",
                height: 120,
              }}
            >
              {MONTHS.map((month, index) => {
                const height = roundedMax
                  ? (monthTotals[index] / roundedMax) * 90
                  : 0;

                return (
                  <Pressable
                    key={month}
                    onPress={() => setSelectedMonthIndex(index)}
                    style={{
                      alignItems: "center",
                      flex: 1,
                    }}
                  >
                    <ThemedView
                      style={{
                        width: barWidth,
                        height: Math.max(6, Math.round(height)),
                        borderRadius: 8,
                        backgroundColor:
                          monthTotals[index] > 0
                            ? "#4F46E5"
                            : "#E5E7EB",
                        opacity: selectedMonthIndex === index ? 0.9 : 1,
                      }}
                    />

                    <ThemedText
                      style={{
                        marginTop: 6,
                        fontSize: 10,
                        color: "#6B7280",
                        fontWeight: "600",
                      }}
                    >
                      {month}
                    </ThemedText>
                  </Pressable>
                );
              })}
            </ThemedView>
          </ThemedView>
        </ThemedView>

        <Modal
          visible={selectedMonthIndex !== null}
          transparent
          animationType="fade"
          onRequestClose={() => setSelectedMonthIndex(null)}
        >
          <ThemedView style={styles.modalOverlay}>
            <ThemedView style={styles.modalCard}>
              <ThemedView style={styles.rangeHeader}>
                <ThemedText style={styles.modalTitle}>
                  {selectedMonthLabel ? `${selectedMonthLabel} ${selectedYear}` : "Month details"}
                </ThemedText>

                <Pressable onPress={() => setSelectedMonthIndex(null)}>
                  <Ionicons name="close-outline" size={24} color="#374151" />
                </Pressable>
              </ThemedView>

              <ThemedText style={styles.planMetaText}>
                Total spent: ₱{selectedMonthIndex !== null ? monthTotals[selectedMonthIndex].toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                }) : "0.00"}
              </ThemedText>

              <ThemedText style={[styles.planMetaText, { marginBottom: 12 }]}>Transactions in {selectedMonthLabel}</ThemedText>

              <FlatList
                data={selectedMonthExpenses}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}
                style={{ maxHeight: 280 }}
                ItemSeparatorComponent={() => (
                  <ThemedView style={styles.separator} />
                )}
                ListEmptyComponent={() => (
                  <ThemedView
                    style={{
                      paddingVertical: 24,
                      alignItems: "center",
                    }}
                  >
                    <Ionicons
                      name="calendar-outline"
                      size={40}
                      color="#9CA3AF"
                    />

                    <ThemedText
                      style={{
                        marginTop: 12,
                        color: "#6B7280",
                        fontSize: 14,
                      }}
                    >
                      No expenses for this month.
                    </ThemedText>
                  </ThemedView>
                )}
                renderItem={({ item }) => (
                  <ThemedView style={styles.planItem}>
                    <ThemedView style={styles.planRow}>
                      <Ionicons
                        name="receipt-outline"
                        size={20}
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
                        </ThemedView>
                      </ThemedView>
                      <ThemedText
                        style={{
                          fontSize: 15,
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
        </Modal>

        <ThemedView
          style={[
            styles.mainCard,
            {
              marginTop: 16,
              flex: 1,
            },
          ]}
        >
          <ThemedView style={styles.listHeaderRow}>
            <ThemedText style={styles.sectionTitle}>
              Expense History
            </ThemedText>

            <Pressable
              onPress={() => router.push("/history-all")}
            >
              <ThemedText
                style={[
                  styles.sectionHint,
                  { color: "#4F46E5", fontWeight: "700" },
                ]}
              >
                View all
              </ThemedText>
            </Pressable>
          </ThemedView>

          <FlatList
            data={previewRows}
            scrollEnabled={false}
            nestedScrollEnabled={false}
            keyExtractor={(item, index) =>
              item ? item.id : `placeholder-${index}`
            }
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
            renderItem={({ item }) =>
              item ? (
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
                          {new Date(
                            item.createdAt
                          ).toLocaleDateString()}
                        </ThemedText>

                        <ThemedText style={styles.planMetaDot}>
                          •
                        </ThemedText>

                        <ThemedText style={styles.planMetaText}>
                          {new Date(
                            item.createdAt
                          ).toLocaleTimeString([], {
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
                      ₱
                      {item.total.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </ThemedText>
                  </ThemedView>
                </ThemedView>
              ) : (
                <ThemedView
                  style={[
                    styles.planItem,
                    {
                      height: 80,
                      backgroundColor: "#F9FAFB",
                      opacity: 0.5,
                    },
                  ]}
                />
              )
            }
          />
        </ThemedView>

      </ScrollView>
    </SafeAreaView>
  );
}

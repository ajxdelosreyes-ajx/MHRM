import React, { useState } from "react";
import { Alert, Pressable, View } from "react-native";
import { useRouter } from "expo-router";

import { auth, db } from "@/lib/firebase";
import { push, ref, remove, set } from "firebase/database";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";

import HeroHeader from "@/components/dasboard/HeroHeader";
import BudgetList from "@/components/dasboard/BudgetList";
import BudgetPlanCard from "@/components/dasboard/BudgetPlanCard";
import BudgetModal from "@/components/dasboard/BudgetModal";
import BudgetActionMenu from "@/components/dasboard/BudgetActionMenu";
import UpgradeModal from "@/components/dasboard/UpgradeModal";

import { styles } from "./style";

import useBudgetPlans from "@/hooks/useBudgetPlans";
import { useCalendarRange } from "@/hooks/useCalendarRange";
import {
  parseMoney,
  formatCurrency,
} from "@/utils/budgetUtils";

type BudgetPlan = {
  id: string;
  budget_name: string;
  budget_period: string;
  budget_income?: number;
  budget_target?: number;
};

export default function Dashboard() {
  const router = useRouter();
  const uid = auth.currentUser?.uid;

  const {
    plans,
    loadingPlans,
    userName,
    planLabel,
    isPaidPlan,
    limit,
  } = useBudgetPlans(uid);

  const {
    startDate,
    endDate,
    setStartDate,
    setEndDate,
    markedDates,
    onDayPress,
    clearRange,
  } = useCalendarRange();

  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] =
    useState<"create" | "edit">("create");

  const [budgetName, setBudgetName] = useState("");
  const [budgetIncome, setBudgetIncome] = useState("");
  const [budgetTarget, setBudgetTarget] = useState("");

  const [saving, setSaving] = useState(false);

  const [showUpgradeModal, setShowUpgradeModal] =
    useState(false);

  const [actionMenuVisible, setActionMenuVisible] =
    useState(false);

  const [selectedPlan, setSelectedPlan] =
    useState<BudgetPlan | null>(null);

  const used = plans.length;
  const remaining = Math.max(0, limit - used);

  const resetForm = () => {
    setBudgetName("");
    setBudgetIncome("");
    setBudgetTarget("");
    clearRange();
  };

  const handleOpenCreateModal = () => {
    if (!uid) {
      Alert.alert(
        "Not signed in",
        "Please log in to create a budget plan."
      );
      return;
    }

    if (!isPaidPlan && plans.length >= limit) {
      setShowUpgradeModal(true);
      return;
    }

    setModalMode("create");
    setSelectedPlan(null);
    resetForm();
    setShowModal(true);
  };

    const handleOpenEditModal = (plan: BudgetPlan) => {
    if (!uid) {
      Alert.alert(
        "Not signed in",
        "Please log in to edit a budget plan."
      );
      return;
    }

    setModalMode("edit");
    setSelectedPlan(plan);

    setBudgetName(plan.budget_name);

    if (plan.budget_period) {
      const [start, end] = plan.budget_period
        .split("–")
        .map((x) => x.trim());

      setStartDate(start || null);
      setEndDate(end || null);
    } else {
      clearRange();
    }

    setBudgetIncome(
      plan.budget_income
        ? String(plan.budget_income)
        : ""
    );

    setBudgetTarget(
      plan.budget_target
        ? String(plan.budget_target)
        : ""
    );

    setShowModal(true);
  };

  const handleSave = async () => {
    if (!uid) return;

    const income = parseMoney(budgetIncome);
    const target = parseMoney(budgetTarget);

    if (!budgetName.trim()) {
      Alert.alert(
        "Missing budget name",
        "Please enter a budget name."
      );
      return;
    }

    if (!startDate || !endDate) {
      Alert.alert(
        "Missing dates",
        "Please select a budget period."
      );
      return;
    }

    if (!income || !target) {
      Alert.alert(
        "Missing values",
        "Please enter your income and target budget."
      );
      return;
    }

    if (
      modalMode === "create" &&
      !isPaidPlan &&
      plans.length >= limit
    ) {
      setShowUpgradeModal(true);
      return;
    }

    try {
      setSaving(true);

      const payload = {
        budget_name: budgetName.trim(),
        budget_period: `${startDate} – ${endDate}`,
        budget_income: income,
        budget_target: target,
      };

      if (modalMode === "create") {
        const newRef = push(ref(db, `budget/${uid}`));
        await set(newRef, payload);
      } else if (selectedPlan) {
        await set(
          ref(db, `budget/${uid}/${selectedPlan.id}`),
          payload
        );
      }

      setShowModal(false);
      setSelectedPlan(null);
      resetForm();
    } catch (e: any) {
      Alert.alert(
        "Error",
        e?.message ?? "Unable to save budget."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDeletePlan = (plan: BudgetPlan) => {
    if (!uid) return;

    Alert.alert(
      "Delete Budget",
      `Delete "${plan.budget_name}"?`,
      [
        {
          text: "Cancel",
          style: "cancel",
        },
              {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await remove(
                ref(db, `budget/${uid}/${plan.id}`)
              );
            } catch (e: any) {
              Alert.alert(
                "Error",
                e?.message ?? "Unable to delete budget."
              );
            }
          },
        },
      ]
    );
  };

  const handleAddExpense = (plan: BudgetPlan) => {
    router.push({
      pathname: "/scan",
      params: {
        budgetId: plan.id,
      },
    });
  };

  const handleOpenInsights = (plan: BudgetPlan) => {
    router.push({
      pathname: "/insights",
      params: {
        budgetId: plan.id,
        name: plan.budget_name,
      },
    });
  };

  const openActionMenu = (plan: BudgetPlan) => {
    setSelectedPlan(plan);
    setActionMenuVisible(true);
  };

  const closeActionMenu = () => {
    setActionMenuVisible(false);
    setSelectedPlan(null);
  };

  const renderItem = ({
    item,
  }: {
    item: BudgetPlan;
  }) => (
    <BudgetPlanCard
      item={item}
      formatCurrency={formatCurrency}
      onPress={() => handleOpenInsights(item)}
      onLongPress={() => openActionMenu(item)}
    />
  );

  const incomePreview = parseMoney(budgetIncome);
  const targetPreview = parseMoney(budgetTarget);

  const plannedSavingsPreview =
    incomePreview && targetPreview
      ? incomePreview - targetPreview
      : 0;

  return (
    <ThemedView style={styles.container}>
      <HeroHeader
        userName={userName}
        planLabel={planLabel}
        isPaidPlan={isPaidPlan}
        used={used}
        limit={limit}
        remaining={remaining}
      />

      <View style={styles.mainCard}>
        <View style={styles.actions}>
          <Pressable
            style={[
              styles.actionBtn,
              {
                backgroundColor: "#4F46E5",
              },
            ]}
            onPress={handleOpenCreateModal}
          >
            <ThemedText style={styles.actionText}>
              Create a Budget Plan
            </ThemedText>
          </Pressable>

          <View style={styles.limitPill}>
            <ThemedText style={styles.limitText}>
              {isPaidPlan
                ? `${used}`
                : `${used}/${limit}`}
            </ThemedText>

            <ThemedText style={styles.limitSubText}>
              {isPaidPlan
                ? "Plans on Pro"
                : "Plans used"}
            </ThemedText>
          </View>
        </View>

        <BudgetList
          plans={plans}
          loadingPlans={loadingPlans}
          renderItem={renderItem}
        />
      </View>
      <BudgetModal
        visible={showModal}
        editMode={modalMode === "edit"}
        budgetName={budgetName}
        setBudgetName={setBudgetName}
        budgetIncome={budgetIncome}
        setBudgetIncome={setBudgetIncome}
        budgetTarget={budgetTarget}
        setBudgetTarget={setBudgetTarget}
        startDate={startDate}
        endDate={endDate}
        markedDates={markedDates}
        onDayPress={onDayPress}
        clearRange={clearRange}
        plannedSavingsPreview={plannedSavingsPreview}
        formatCurrency={formatCurrency}
        onCancel={() => {
          setShowModal(false);
          setSelectedPlan(null);
          resetForm();
        }}
        onSave={handleSave}
      />

      <BudgetActionMenu
        visible={actionMenuVisible}
        selectedPlan={selectedPlan}
        onClose={closeActionMenu}
        onEdit={() => {
          if (!selectedPlan) return;

          closeActionMenu();
          handleOpenEditModal(selectedPlan);
        }}
        onDelete={() => {
          if (!selectedPlan) return;

          closeActionMenu();
          handleDeletePlan(selectedPlan);
        }}
        onAddExpense={() => {
          if (!selectedPlan) return;

          closeActionMenu();
          handleAddExpense(selectedPlan);
        }}
      />

      <UpgradeModal
        visible={showUpgradeModal}
        limit={limit}
        onUpgrade={() => {
          setShowUpgradeModal(false);
          router.push("/plans");
        }}
        onClose={() => setShowUpgradeModal(false)}
      />
    </ThemedView>
  );
}
import { useState } from "react";

type BudgetPlan = {
  id: string;
  budget_name: string;
  budget_period: string;
  budget_income?: number;
  budget_target?: number;
};

export default function useBudgetModal() {
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit">("create");

  const [name, setName] = useState("");
  const [income, setIncome] = useState("");
  const [targetBudget, setTargetBudget] = useState("");

  const [saving, setSaving] = useState(false);

  const [selectedPlan, setSelectedPlan] = useState<BudgetPlan | null>(null);

  const resetForm = () => {
    setName("");
    setIncome("");
    setTargetBudget("");
  };

  const openCreate = () => {
    setModalMode("create");
    setSelectedPlan(null);
    resetForm();
    setShowModal(true);
  };

  const openEdit = (plan: BudgetPlan) => {
    setModalMode("edit");
    setSelectedPlan(plan);

    setName(plan.budget_name);
    setIncome(
      plan.budget_income && plan.budget_income > 0
        ? String(plan.budget_income)
        : ""
    );
    setTargetBudget(
      plan.budget_target && plan.budget_target > 0
        ? String(plan.budget_target)
        : ""
    );

    setShowModal(true);
  };

  const close = () => {
    setShowModal(false);
    setSelectedPlan(null);
    resetForm();
  };

  return {
    showModal,
    setShowModal,

    modalMode,
    setModalMode,

    name,
    setName,

    income,
    setIncome,

    targetBudget,
    setTargetBudget,

    saving,
    setSaving,

    selectedPlan,
    setSelectedPlan,

    resetForm,

    openCreate,
    openEdit,
    close,
  };
}
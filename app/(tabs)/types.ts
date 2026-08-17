export type BudgetPlan = {
  id: string;
  budget_name: string;
  budget_period: string;
  budget_income?: number;
  budget_target?: number;
};
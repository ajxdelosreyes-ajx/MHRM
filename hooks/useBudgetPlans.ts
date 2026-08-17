import { useEffect, useState } from "react";
import { onValue, ref } from "firebase/database";

import { auth, db } from "@/lib/firebase";
import { parseMoney } from "@/utils/budgetUtils";

type BudgetPlan = {
  id: string;
  budget_name: string;
  budget_period: string;
  budget_income?: number;
  budget_target?: number;
};

export default function useBudgetPlans(uid?: string) {
  const [plans, setPlans] = useState<BudgetPlan[]>([]);
  const [limit, setLimit] = useState(5);
  const [loadingPlans, setLoadingPlans] = useState(true);

  const [userName, setUserName] = useState<string | null>(null);
  const [planLabel, setPlanLabel] = useState("Basic Plan");
  const [isPaidPlan, setIsPaidPlan] = useState(false);

  useEffect(() => {
    if (!uid) {
      setPlans([]);
      setLoadingPlans(false);
      return;
    }

    const trialRef = ref(db, `users/${uid}/trial`);
    const unsubscribeTrial = onValue(trialRef, (snap) => {
      const value = snap.val();
      setLimit(typeof value === "number" ? value : 5);
    });

    const userRef = ref(db, `users/${uid}`);
    const unsubscribeUser = onValue(userRef, (snap) => {
      const value = snap.val() ?? {};
      const payment = !!value.payment;
      const subscriptionEnd = value.subscription_end ? new Date(value.subscription_end) : null;
      const paid = payment || (subscriptionEnd ? subscriptionEnd >= new Date() : false);

      setIsPaidPlan(paid);
      setPlanLabel(paid ? "Pro Plan" : "Basic Plan");

      const currentUser = auth.currentUser;

      setUserName(
        value.name ??
          currentUser?.displayName ??
          currentUser?.email?.split("@")[0] ??
          null
      );
    });

    const budgetRef = ref(db, `budget/${uid}`);
    const unsubscribeBudget = onValue(budgetRef, (snap) => {
      const value = snap.val() ?? {};

      const items: BudgetPlan[] = Object.keys(value).map((key) => ({
        id: key,
        budget_name: value[key]?.budget_name ?? "",
        budget_period: value[key]?.budget_period ?? "",
        budget_income: parseMoney(value[key]?.budget_income),
        budget_target: parseMoney(value[key]?.budget_target),
      }));

      items.reverse();

      setPlans(items);
      setLoadingPlans(false);
    });

    return () => {
      unsubscribeTrial();
      unsubscribeUser();
      unsubscribeBudget();
    };
  }, [uid]);

  return {
    plans,
    limit,
    loadingPlans,
    userName,
    planLabel,
    isPaidPlan,
  };
}
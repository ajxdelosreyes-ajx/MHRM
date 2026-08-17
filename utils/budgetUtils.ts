export const parseMoney = (
  val: string | number | undefined | null
): number =>
  typeof val === "number"
    ? val
    : parseFloat(String(val ?? "").replace(/[^\d.]/g, "")) || 0;

export const formatCurrency = (n?: number) => {
  const num = typeof n === "number" ? n : 0;

  if (!num) return "—";

  return `₱${num.toLocaleString("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

export const toDate = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};

export const fmt = (date: Date) => {
  const y = date.getFullYear();
  const m = `${date.getMonth() + 1}`.padStart(2, "0");
  const d = `${date.getDate()}`.padStart(2, "0");

  return `${y}-${m}-${d}`;
};

export const daysBetween = (start: string, end: string) => {
  const out: string[] = [];

  for (
    let dt = new Date(toDate(start));
    dt <= toDate(end);
    dt.setDate(dt.getDate() + 1)
  ) {
    out.push(fmt(dt));
  }

  return out;
};
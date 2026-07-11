import { formatCurrency } from "./utils";

export {
  STATS,
  SERVICES,
  WHY_CHOOSE,
  DESTINATIONS,
  FAQS,
  SITE,
} from "./constants";

export function formatCurrencyMaybe(
  amount: number | null | undefined,
  currency = "USD",
): string {
  if (amount == null) return "—";
  return formatCurrency(amount, currency);
}

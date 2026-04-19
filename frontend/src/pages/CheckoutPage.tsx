import { CheckoutPanel } from "../components/home/CheckoutPanel";
import type { OrderTotals } from "../types";

type CheckoutPageProps = {
  hasCartItems: boolean;
  totals: OrderTotals;
  onCreateOrder: (input: {
    receiverName: string;
    receiverPhone: string;
    shippingAddress: string;
    paymentMethod: string;
  }) => Promise<void>;
};

export function CheckoutPage({ hasCartItems, totals, onCreateOrder }: CheckoutPageProps) {
  return (
    <CheckoutPanel hasCartItems={hasCartItems} totals={totals} onCreateOrder={onCreateOrder} />
  );
}

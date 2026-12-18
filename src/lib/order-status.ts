import type { FulfilmentMethod } from "@/types/order";

export const PICKUP_LOCATION_LABEL = "Pickup at Abuja atelier";

/**
 * Patron-facing label for an order status. For pickup orders, DELIVERED
 * means the patron collected the pair from the atelier.
 */
export function getOrderStatusLabel(
  status: string,
  fulfilmentMethod?: FulfilmentMethod | null
): string {
  switch (status.toUpperCase()) {
    case "PENDING":
      return "Awaiting Payment";
    case "PAID":
    case "SUCCESS":
      return "Paid";
    case "IN_WORKSHOP":
      return "In Workshop";
    case "DISPATCHED":
      return "Dispatched";
    case "READY_FOR_PICKUP":
      return "Ready for Pickup at Abuja Atelier";
    case "DELIVERED":
      return fulfilmentMethod === "pickup" ? "Collected" : "Delivered";
    case "CANCELLED":
      return "Cancelled";
    case "FAILED":
      return "Payment Failed";
    default:
      return status.replace(/_/g, " ");
  }
}

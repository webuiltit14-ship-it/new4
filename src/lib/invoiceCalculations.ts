import type { InvoiceFormData } from "@/types/invoice";

/** Sum of all charge line items before GST */
export function getChargesSubtotal(data: InvoiceFormData): number {
  return (
    data.carHireDays * data.ratePerDay +
    data.airportAmount +
    data.hillsAmount +
    data.totalRunningKms * data.ratePerKm +
    data.extraRunningKms * data.extraRunningKmsRate +
    data.extraRunningHrs * data.extraRunningHrsRate +
    data.driverBattaDays * data.driverBattaRate +
    data.nightHaltCharges * data.nightHaltDays +
    data.fuelLitres * data.fuelRate +
    data.oilLitres * data.oilRate +
    data.tollGates +
    data.otherStatePermit
  );
}

/** GST amount from subtotal × GST % (rounded to nearest rupee) */
export function getGstAmount(data: InvoiceFormData): number {
  const sub = getChargesSubtotal(data);
  const pct = Number(data.gstPercent) || 0;
  if (pct <= 0) return 0;
  return Math.round((sub * pct) / 100);
}

export function getGrandTotal(data: InvoiceFormData): number {
  return getChargesSubtotal(data) + getGstAmount(data);
}

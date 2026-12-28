/**
 * Donation hub content — item categories, presets and handover options.
 * Kept separate from orgContent so the OCMS admin can edit it independently.
 */

export interface MaterialCategory {
  id: string;
  label: string;
  hint: string;
}

export const materialCategories: MaterialCategory[] = [
  { id: "clothing", label: "Clothing", hint: "Clean, wearable adult or child sizes" },
  { id: "quran", label: "Qur'an copies", hint: "Copies of the Holy Qur'an for mosques" },
  { id: "equipment", label: "Equipment", hint: "Describe the equipment in the details field" },
  { id: "waterwell", label: "Water well support", hint: "Support for our water well projects" },
  { id: "other", label: "Something else", hint: "Tell us in the details field" },
];

export const handoverMethods = [
  {
    id: "dropoff",
    label: "I will drop it off",
    description: "Bring items to our office in Yebu, Manna Woreda, on weekdays between 8:00 AM and 6:00 PM.",
  },
  {
    id: "pickup",
    label: "Please collect from me",
    description: "Our team can arrange to collect the items from you. We will confirm the details with you.", // TODO: confirm pickup coverage area
  },
] as const;

// Amounts are in ETB.
export const presetAmounts = [250, 500, 1000, 2500, 5000];

// Lower amounts support Jumu'ah donations; higher amounts go to student support and home renovations.
// TODO: confirm where the cut-off between "lower" and "higher" falls (assumed: 1000 and below / above 1000).
export const impactPerAmount: Record<number, string> = {
  250: "Supports our Friday (Jumu'ah) food drives",
  500: "Supports our Friday (Jumu'ah) food drives",
  1000: "Supports our Friday (Jumu'ah) food drives",
  2500: "Goes to student support and home renovations",
  5000: "Goes to student support and home renovations",
};

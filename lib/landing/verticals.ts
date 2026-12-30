export const demoVerticalIds = [
  "hvac",
  "commercialRefrigeration",
  "electrical",
  "generators",
  "upsCriticalPower",
  "facilityMaintenance",
  "other",
] as const;

export type DemoVerticalId = (typeof demoVerticalIds)[number];

export function isDemoVerticalId(value: string): value is DemoVerticalId {
  return demoVerticalIds.includes(value as DemoVerticalId);
}

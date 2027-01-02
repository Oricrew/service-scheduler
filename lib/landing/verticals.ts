import { landingTradeIds } from "@/lib/landing/constants";

export const demoVerticalIds = [...landingTradeIds, "other"] as const;

export type DemoVerticalId = (typeof demoVerticalIds)[number];

export function isDemoVerticalId(value: string): value is DemoVerticalId {
  return demoVerticalIds.includes(value as DemoVerticalId);
}

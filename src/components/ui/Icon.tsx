import {
  BadgeCheck,
  ChartColumn,
  FileCheck,
  HandCoins,
  Megaphone,
  Network,
  ReceiptText,
  ScanSearch,
  Smile,
  Target,
  TrendingUp,
  UserCheck,
  type LucideProps,
} from "lucide-react";
import type { ComponentType } from "react";

/**
 * lucide-react is the only icon library. Data files refer to icons by these
 * keys, so adding an icon means one import and one line here.
 */
const registry = {
  badgeCheck: BadgeCheck,
  chartColumn: ChartColumn,
  fileCheck: FileCheck,
  handCoins: HandCoins,
  megaphone: Megaphone,
  network: Network,
  receiptText: ReceiptText,
  scanSearch: ScanSearch,
  smile: Smile,
  target: Target,
  trendingUp: TrendingUp,
  userCheck: UserCheck,
} satisfies Record<string, ComponentType<LucideProps>>;

export type IconName = keyof typeof registry;

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const Component = registry[name];
  return <Component aria-hidden="true" strokeWidth={1.75} {...props} />;
}

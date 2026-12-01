import {
  CalendarCheck,
  ChartColumn,
  CodeXml,
  Globe,
  GraduationCap,
  Phone,
  ShoppingBag,
  Users,
  Workflow,
  type LucideProps,
} from "lucide-react";
import type { Service } from "@/content/services";

const icons = {
  phone: Phone,
  calendar: CalendarCheck,
  code: CodeXml,
  workflow: Workflow,
  users: Users,
  graduation: GraduationCap,
  globe: Globe,
  bag: ShoppingBag,
  chart: ChartColumn,
} as const;

export function ServiceIcon({ icon, ...props }: { icon: Service["icon"] } & LucideProps) {
  const Icon = icons[icon];
  return <Icon aria-hidden="true" {...props} />;
}

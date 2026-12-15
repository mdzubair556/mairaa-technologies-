import {
  Bot,
  Building2,
  Code2,
  Cpu,
  Factory,
  GraduationCap,
  HeartPulse,
  Landmark,
  Receipt,
  Rocket,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Store,
  TrendingUp,
} from "lucide-react";

const ICON_MAP = {
  Bot,
  TrendingUp,
  Sparkles,
  ShoppingBag,
  Code2,
  Receipt,
  Cpu,
  HeartPulse,
  GraduationCap,
  Store,
  ShoppingCart,
  Building2,
  Landmark,
  Factory,
  Rocket,
} as const;

export function DynamicIcon({
  name,
  className = "w-5 h-5",
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICON_MAP[name as keyof typeof ICON_MAP] || Cpu;
  return <Icon className={className} aria-hidden="true" />;
}

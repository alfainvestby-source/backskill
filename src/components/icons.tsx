import {
  ArrowLeftRight, Award, BadgeCheck, Calculator, ChefHat, FileSignature, FileText, Flame, GitCompare, GraduationCap,
  HandHeart, HardHat, HeartPulse, Plane, Route, Scale, Stethoscope, Truck, Zap, type LucideIcon,
} from 'lucide-react'

/** Icon names usable in content (nav items, filter cards). Only icons listed here end up in the bundle. */
const ICONS: Record<string, LucideIcon> = {
  healthcare: HeartPulse, hospitality: ChefHat, logistics: Truck, trades: HardHat,
  nurse: Stethoscope, care: HandHeart, chef: ChefHat, truck: Truck, electric: Zap, weld: Flame,
  process: Route, direct: FileSignature, bridge: ArrowLeftRight, verified: BadgeCheck, onboard: GraduationCap,
  recognition: Award, permits: FileText, posting: Plane, fair: Scale, calculator: Calculator, compare: GitCompare,
}

export function ContentIcon({ name, size = 20 }: { name?: string; size?: number }) {
  const I = name ? ICONS[name] : undefined
  return I ? <I size={size} strokeWidth={1.75} aria-hidden="true" /> : null
}

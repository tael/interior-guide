import {
  AppWindow, ChefHat, Droplets, Grid2x2, Hammer, House, Lightbulb, PaintBucket, Paintbrush, ShowerHead,
  type LucideIcon,
} from 'lucide-react'

const ICONS: Record<string, LucideIcon> = {
  AppWindow, ChefHat, Droplets, Grid2x2, Hammer, House, Lightbulb, PaintBucket, Paintbrush, ShowerHead,
}

export function CategoryIcon({ name, className }: { name: string; className?: string }) {
  const Icon = ICONS[name] ?? House
  return <Icon className={className} strokeWidth={1.75} aria-hidden="true" />
}

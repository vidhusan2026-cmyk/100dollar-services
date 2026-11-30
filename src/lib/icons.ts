import {
  Briefcase,
  Clapperboard,
  Code2,
  Palette,
  PenLine,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react'
import type { CategoryIcon } from '../data/services'

export const categoryIcons: Record<CategoryIcon, LucideIcon> = {
  code: Code2,
  palette: Palette,
  trending: TrendingUp,
  writing: PenLine,
  video: Clapperboard,
  briefcase: Briefcase,
}

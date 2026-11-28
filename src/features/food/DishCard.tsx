import { Link } from 'react-router'
import type { Dish } from '@/data/dishTypes'
import { dishPath } from '@/data/dishes'
import { getCountry } from '@/data/countries'
import { WikiImage } from '@/components/ui/WikiImage'
import { Flag } from '@/components/ui/Flag'
import { formatMinutes } from '@/lib/format'

export function DishCard({ dish: d, tall }: { dish: Dish; tall?: boolean }) {
  const c = getCountry(d.country)!
  return (
    <Link to={dishPath(d)} className="group block">
      <div className="overflow-hidden">
        <WikiImage title={d.wiki} alt={d.name} className={`${tall ? 'aspect-[3/4]' : 'aspect-[4/3]'} transition-transform duration-[1.2s] ease-editorial group-hover:scale-[1.04]`} />
      </div>
      <div className="label-mono mt-4 flex items-center gap-2 text-muted">
        <Flag cca2={c.cca2} className="h-3 w-4" />
        {c.name} · {d.mealType}
      </div>
      <p className="mt-1.5 font-serif text-3xl leading-none group-hover:text-terra">{d.name}</p>
      <p className="label-mono mt-2 text-muted">
        {formatMinutes(d.prep + d.cook)} · {d.difficulty}
        {d.dietary.length > 0 && ` · ${d.dietary.join(', ')}`}
      </p>
    </Link>
  )
}

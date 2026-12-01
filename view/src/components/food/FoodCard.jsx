import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { money } from '../../utils/format.js'
import FoodImage from './FoodImage.jsx'

export default function FoodCard({ food, onAdd, compact = false }) {
  return (
    <article className={`food-card group ${compact ? 'compact' : ''}`}>
      <Link to={`/menu/${food.id}`} className="block overflow-hidden relative">
        <FoodImage src={food.image} alt={food.name} className="food-image" loading="lazy"/>
        <span className="absolute left-4 top-4 rounded-full bg-sora-charcoal/85 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white">Chef's pick</span>
      </Link>
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div><Link to={`/menu/${food.id}`}><h3 className="font-display text-2xl text-sora-charcoal group-hover:text-sora-red transition">{food.name}</h3></Link><p className="mt-2 min-h-10 text-sm leading-5 text-sora-charcoal/55 line-clamp-2">{food.description || 'A fresh Lava Suchi house creation.'}</p></div>
          <span className="font-display text-xl text-sora-red whitespace-nowrap">{money(food.price)}</span>
        </div>
        {onAdd && <button onClick={() => onAdd(food)} disabled={food.isAvailable === false} className="mt-5 flex w-full items-center justify-between border-t border-sora-charcoal/10 pt-4 text-sm font-bold text-sora-charcoal hover:text-sora-red transition disabled:opacity-50"><span>{food.isAvailable === false ? 'Unavailable' : 'Add to order'}</span><span className="grid h-9 w-9 place-items-center rounded-full bg-sora-charcoal text-white group-hover:bg-sora-red transition"><Plus size={16}/></span></button>}
      </div>
    </article>
  )
}

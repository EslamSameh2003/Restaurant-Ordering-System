import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { useCart } from '../../context/CartContext.jsx'
import { money } from '../../utils/format.js'
import FoodImage from '../../components/food/FoodImage.jsx'

export default function Cart() {
  const { items, subtotal, loading, update, remove, clear } = useCart()
  if (loading) return <div className="mx-auto max-w-7xl px-5 py-16"><div className="skeleton h-12 w-52 rounded-xl"/><div className="mt-8 skeleton h-64 rounded-2xl"/></div>
  if (!items.length) return <div className="mx-auto max-w-7xl px-5 py-24 text-center"><div className="surface-card mx-auto max-w-xl p-10 md:p-14"><div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-sora-red/10 text-2xl text-sora-red">♡</div><h1 className="page-title mt-5 italic">Your cart is empty</h1><p className="mt-3 text-sora-charcoal/55">Find something delicious to share.</p><Link to="/menu" className="btn btn-red mt-7">Explore the menu</Link></div></div>
  return (
    <div className="min-h-[70vh] bg-sora-cream">
    <div className="mx-auto max-w-7xl px-5 py-12 md:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="page-kicker">Almost yours</p><h1 className="page-title italic">Your cart</h1></div><button onClick={clear} className="text-sm font-bold text-sora-charcoal/55 transition hover:text-sora-red">Clear cart</button></div>
      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1fr_360px]">
        <div className="surface-card divide-y divide-sora-beige px-5 md:px-7">{items.map(item => {
          const food=item.food||{}
          return <div key={item.id} className="flex items-center gap-4 py-5"><FoodImage className="h-20 w-20 rounded-xl object-cover md:h-24 md:w-24" src={food.image} alt={food.name}/><div className="min-w-0 flex-1"><h2 className="truncate font-heading text-lg font-bold md:text-xl">{food.name}</h2><p className="mt-1 text-sm text-sora-charcoal/50">{money(food.price)} each</p><div className="mt-3 flex h-9 w-fit items-center rounded-full border border-sora-beige bg-sora-cream"><button className="px-3" onClick={()=>update(food.id,Math.max(1,Number(item.quantity)-1))} aria-label={`Decrease ${food.name} quantity`}><Minus size={14}/></button><span className="w-7 text-center text-sm">{item.quantity}</span><button className="px-3" onClick={()=>update(food.id,Number(item.quantity)+1)} aria-label={`Increase ${food.name} quantity`}><Plus size={14}/></button></div></div><div className="text-right"><p className="font-heading font-bold">{money(Number(food.price)*Number(item.quantity))}</p><button className="mt-3 text-sora-charcoal/40 transition hover:text-sora-red" onClick={()=>remove(food.id)} aria-label={`Remove ${food.name}`}><Trash2 size={18}/></button></div></div>
        })}</div>
        <aside className="surface-card h-fit p-6 md:p-7"><p className="page-kicker">Order summary</p><h2 className="mt-2 font-heading text-2xl font-bold">Ready when you are</h2><div className="mt-6 flex justify-between"><span>Subtotal</span><strong>{money(subtotal)}</strong></div><div className="mt-3 flex justify-between text-sm text-sora-charcoal/50"><span>Delivery</span><span>Calculated at checkout</span></div><div className="mt-6 flex justify-between border-t border-sora-beige pt-5 font-bold"><span>Total</span><span>{money(subtotal)}</span></div><Link to="/checkout" className="btn btn-red mt-6 w-full">Continue to checkout</Link><Link to="/menu" className="mt-4 block text-center text-sm font-bold text-sora-charcoal/55 hover:text-sora-red">Keep exploring menu</Link></aside>
      </div>
    </div>
    </div>
  )
}

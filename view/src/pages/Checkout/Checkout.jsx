import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext.jsx'
import { orderService } from '../../services/apiServices.js'
import { errorMessage, money } from '../../utils/format.js'

export default function Checkout() {
  const { items, subtotal, clear } = useCart()
  const [code, setCode] = useState('')
  const [applied, setApplied] = useState('')
  const [discountError, setDiscountError] = useState('')
  const [placing, setPlacing] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(null)
  const navigate = useNavigate()

  const apply = () => {
    setDiscountError('')
    if (!code.trim()) { setApplied(''); return }
    setApplied(code.trim().toUpperCase())
  }

  const placeOrder = async () => {
    if (placing) return
    setPlacing(true); setError('')
    try {
      const { data } = await orderService.create(applied)
      setSuccess(data.data)
      await clear()
    } catch (e) {
      setError(errorMessage(e))
      if (applied) setDiscountError(errorMessage(e))
    } finally { setPlacing(false) }
  }
  if (success) return <div className="mx-auto max-w-xl px-5 py-24 text-center"><div className="surface-card p-10 md:p-14"><div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-sora-green text-3xl text-white">✓</div><h1 className="page-title mt-6 italic">Order received</h1><p className="mt-3 text-sora-charcoal/60">Your order #{success.id} is now Pending.</p><button className="btn btn-red mt-7" onClick={()=>navigate('/orders')}>View my orders</button></div></div>
  if (!items.length) return <div className="mx-auto max-w-7xl px-5 py-24 text-center"><div className="surface-card mx-auto max-w-xl p-10"><h1 className="page-title italic">Nothing to checkout</h1><p className="mt-3 text-sora-charcoal/55">Add your favorites to the cart first.</p><button className="btn btn-red mt-7" onClick={()=>navigate('/menu')}>Explore menu</button></div></div>

  return <div className="min-h-[70vh] bg-sora-cream"><div className="mx-auto max-w-7xl px-5 py-12 md:py-16">
    <p className="page-kicker">One last step</p><h1 className="page-title italic">Checkout</h1>
    <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1fr_390px]">
      <section className="space-y-6">
        <div className="surface-card p-6 md:p-8"><h2 className="font-heading text-2xl font-bold">Your order</h2><div className="mt-5 divide-y divide-sora-beige">{items.map(item=><div key={item.id} className="flex justify-between gap-4 py-4"><div><p className="font-bold">{item.food?.name}</p><p className="mt-1 text-sm text-sora-charcoal/50">Quantity: {item.quantity} × {money(item.food?.price)}</p></div><strong>{money(Number(item.food?.price||0)*Number(item.quantity||0))}</strong></div>)}</div></div>
        <div className="surface-card p-6 md:p-8"><h2 className="font-heading text-2xl font-bold">Payment method</h2><div className="mt-4 flex items-center gap-4 rounded-xl border border-sora-red/30 bg-sora-red/5 p-5"><div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sora-red text-white">$</div><div><strong>Cash on delivery</strong><p className="mt-1 text-sm text-sora-charcoal/55">Pay in cash when your order arrives.</p></div><span className="ml-auto h-4 w-4 rounded-full border-[5px] border-sora-red"/></div></div>
      </section>
      <aside className="surface-card h-fit p-6 md:p-7"><p className="page-kicker">Summary</p><div className="mt-5 flex justify-between"><span>Subtotal</span><strong>{money(subtotal)}</strong></div>
        <div className="mt-6"><label className="label" htmlFor="discount-code">Discount code</label><div className="flex gap-2"><input id="discount-code" className="field min-w-0 rounded-full" value={code} onChange={e=>setCode(e.target.value)} placeholder="Enter code"/><button type="button" className="btn btn-dark px-5" onClick={apply}>Apply</button></div>{applied&&!discountError&&<p className="mt-2 text-sm text-sora-green">Code {applied} is ready to validate.</p>}{discountError&&<p className="mt-2 text-sm text-sora-red">{discountError}</p>}</div>
        <div className="mt-6 flex justify-between border-t border-sora-beige pt-5 font-bold"><span>Total</span><span>{money(subtotal)}</span></div>{error&&!discountError&&<p className="mt-4 text-sm text-sora-red">{error}</p>}<button className="btn btn-red mt-6 w-full" onClick={placeOrder} disabled={placing}>{placing?'Placing order...':'Place order'}</button><p className="mt-3 text-center text-xs text-sora-charcoal/45">Your order total is confirmed securely by the restaurant.</p>
      </aside>
    </div>
  </div></div>
}

import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { orderService } from '../../services/apiServices.js'
import { money } from '../../utils/format.js'

const colors={Pending:'bg-sora-beige text-sora-charcoal',Confirmed:'bg-sora-charcoal/5 text-sora-charcoal',Preparing:'bg-sora-red/10 text-sora-red',Ready:'bg-sora-beige text-sora-charcoal',Delivered:'bg-sora-charcoal text-white',Cancelled:'bg-sora-charcoal/5 text-sora-charcoal/55'}
export default function Orders(){
 const [orders,setOrders]=useState([]);const [loading,setLoading]=useState(true);const [error,setError]=useState('')
 useEffect(()=>{orderService.getMy().then(({data})=>setOrders(data.data||[])).catch(e=>setError(e?.response?.data?.message||'Unable to load orders')).finally(()=>setLoading(false))},[])
 const cancel=async id=>{if(!confirm('Cancel this pending order?'))return;try{await orderService.cancel(id);setOrders(v=>v.map(o=>o.id===id?{...o,status:'Cancelled'}:o))}catch(e){setError(e?.response?.data?.message||'Unable to cancel order')}}
 if(loading)return <div className="mx-auto max-w-7xl px-5 py-16"><div className="skeleton h-12 w-44 rounded-xl"/><div className="mt-8 skeleton h-64 rounded-2xl"/></div>
 return <div className="min-h-[70vh] bg-sora-cream"><div className="mx-auto max-w-7xl px-5 py-12 md:py-16">
   <p className="page-kicker">Your Lava Suchi</p><h1 className="page-title italic">Order history</h1>
   {error&&<p className="mt-5 rounded-xl bg-sora-red/5 p-4 text-sora-red">{error}</p>}
   {!orders.length?<div className="surface-card mt-8 p-10 text-center"><h2 className="font-display text-3xl italic">No orders yet</h2><p className="mt-2 text-sora-charcoal/50">Your next favorite meal is just a few clicks away.</p><Link to="/menu" className="btn btn-red mt-6">Explore the menu</Link></div>:<div className="mt-8 space-y-5">{orders.map(order=><article key={order.id} className="surface-card overflow-hidden p-5 md:p-7">
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-sora-beige pb-5"><div><p className="text-xs font-bold uppercase tracking-wider text-sora-charcoal/45">Order #{order.id}</p><p className="mt-1 font-heading font-bold">{new Date(order.createdAt).toLocaleDateString(undefined,{year:'numeric',month:'long',day:'numeric'})}</p></div><span className={`status ${colors[order.status]||'bg-sora-beige text-sora-charcoal'}`}>{order.status}</span></div>
    <div className="divide-y divide-sora-beige/70">{(order.orderItems||[]).map(item=><div key={item.id} className="flex justify-between gap-4 py-4 text-sm"><span>{item.foodName} <span className="text-sora-charcoal/45">× {item.quantity}</span></span><strong>{money(item.total)}</strong></div>)}</div>
    <div className="mt-2 flex flex-wrap items-end justify-between gap-4 border-t border-sora-beige pt-5"><div className="text-sm"><p className="text-sora-charcoal/50">Payment</p><p className="mt-1 font-bold">{order.paymentMethod} on delivery</p><p className="mt-2 text-xs text-sora-charcoal/45">Subtotal {money(order.subtotal)} · Discount {money(order.discountAmount)}</p></div><div className="text-right"><p className="text-xs uppercase tracking-wider text-sora-charcoal/45">Total</p><p className="font-heading text-3xl font-bold text-sora-red">{money(order.total)}</p></div></div>
    {order.status==='Pending'&&<button onClick={()=>cancel(order.id)} className="mt-5 rounded-full border border-sora-beige px-4 py-2 text-sm font-bold text-sora-charcoal/65 transition hover:border-sora-red hover:text-sora-red">Cancel order</button>}
   </article>)}</div>}
 </div></div>
}

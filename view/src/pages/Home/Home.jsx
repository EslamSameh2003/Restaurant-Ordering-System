import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Clock3, Leaf, Utensils } from 'lucide-react'
import FoodCard from '../../components/food/FoodCard.jsx'
import { categoryService, foodService } from '../../services/apiServices.js'
import { useCart } from '../../context/CartContext.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { publicCategories, publicSignaturePlates } from '../../data/publicMenu.js'

export default function Home() {
  const [foods, setFoods] = useState([])
  const [categories, setCategories] = useState([])
  const [menuLoading, setMenuLoading] = useState(true)
  const [menuError, setMenuError] = useState('')
  const { add } = useCart()
  const { isAuthenticated } = useAuth()
  const visibleCategories = isAuthenticated ? categories.slice(0, 8) : publicCategories

  useEffect(() => {
    if (!isAuthenticated) {
      setFoods([])
      setCategories([])
      setMenuError('')
      setMenuLoading(false)
      return
    }

    setMenuLoading(true)
    Promise.all([foodService.getAll(), categoryService.getAll()])
      .then(([f, c]) => { setFoods(f.data); setCategories(c.data) })
      .catch(error => setMenuError(error?.response?.status === 401 ? 'Sign in to explore the live menu.' : 'The menu is temporarily unavailable.'))
      .finally(() => setMenuLoading(false))
  }, [isAuthenticated])

  const handleAdd = async (food) => {
    if (!isAuthenticated) { window.location.href = '/login'; return }
    await add(food.id)
  }

  return (
    <>
      <section className="relative overflow-hidden bg-sora-charcoal text-white">
        <div className="absolute inset-0 opacity-25" style={{backgroundImage:'radial-gradient(circle at 75% 20%, #C83E36 0, transparent 24%), radial-gradient(circle at 20% 80%, #344A3D 0, transparent 22%)'}}/>
        <div className="relative max-w-7xl mx-auto min-h-[650px] px-5 py-16 md:py-20 grid md:grid-cols-[1.05fr_.95fr] items-center gap-8 lg:gap-10">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] backdrop-blur"><span className="h-2 w-2 rounded-full bg-sora-red"/>Fresh Japanese favorites</div>
            <h1 className="mt-7 max-w-xl font-display text-[46px] leading-[0.95] sm:text-[52px] lg:text-[68px]"><span className="italic">Made fresh.</span><br/><span className="italic text-[#F2A68F]">Loved</span> <span className="italic">by all.</span></h1>
            <p className="mt-7 max-w-lg text-base leading-7 text-white/70 md:text-lg">Bright flavors, beautiful rolls, and joyful meals for family moments, friendly gatherings, and everyday cravings.</p>
            <div className="mt-9 flex flex-wrap gap-3"><Link to="/menu" className="btn btn-red px-8">Explore menu</Link><Link to="/menu" className="btn border border-white/25 bg-white/10 px-8 text-white hover:bg-white hover:text-sora-charcoal">Order now</Link></div>
            <div className="mt-10 flex items-center gap-3 text-sm">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-sora-red">✦</span>
              <div><p className="font-bold">Freshly prepared</p><p className="text-xs text-white/50">Made to share and enjoy</p></div>
            </div>
          </div>
          <div className="relative mx-auto mt-8 h-[400px] w-full max-w-[520px] lg:mt-0 lg:h-[500px]">
            <div className="absolute left-3 top-8 h-[410px] w-[82%] rotate-[-4deg] overflow-hidden rounded-[50%_50%_44%_44%] border-[10px] border-white/10 shadow-2xl md:left-8"><img className="h-full w-full object-cover" src="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=900&q=90" alt="Colorful sushi platter"/></div>
            <div className="absolute right-0 top-2 rounded-2xl bg-sora-red px-5 py-4 rotate-6 shadow-xl"><p className="text-[10px] uppercase tracking-[0.18em] text-white/70">Made fresh</p><p className="mt-1 font-display text-2xl">Chef's picks</p></div>
            <div className="absolute bottom-3 right-1 flex items-center gap-3 rounded-2xl bg-sora-cream px-4 py-3 text-sora-charcoal shadow-xl"><span className="grid h-10 w-10 place-items-center rounded-full bg-sora-charcoal text-lg text-white">✦</span><div><p className="text-xs font-bold">Packed with care</p><p className="text-[10px] text-sora-charcoal/50">Delivered right to you</p></div></div>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-24">
        <div className="max-w-7xl mx-auto"><div className="mb-12 flex items-end justify-between"><div><p className="text-xs font-bold tracking-[0.22em] text-sora-red">CHEF'S SELECTION</p><h2 className="section-title feature-heading mt-3">Signature plates</h2></div><Link to={isAuthenticated ? '/menu' : '/login'} state={isAuthenticated ? undefined : { from: '/menu' }} className="hidden sm:flex items-center gap-2 border-b border-sora-red pb-2 text-sm font-bold text-sora-charcoal transition hover:text-sora-red">View full menu <ArrowRight size={16}/></Link></div>
        {!isAuthenticated ? <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{publicSignaturePlates.map(plate => <Link key={plate.name} to="/login" state={{ from: '/menu' }} className="group overflow-hidden rounded-2xl border border-sora-charcoal/10 bg-white shadow-[0_12px_35px_rgba(23,23,23,.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_45px_rgba(23,23,23,.16)]"><div className="relative h-64 overflow-hidden"><img className="h-full w-full object-cover transition duration-700 group-hover:scale-105" src={plate.image} alt={plate.name}/><span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"/><span className="absolute left-5 top-5 rounded-full bg-sora-red px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white">Chef's pick</span><h3 className="absolute bottom-5 left-5 right-5 font-display text-3xl font-bold text-white">{plate.name}</h3></div><div className="flex items-center justify-between gap-3 p-5"><span className="text-sm font-semibold text-sora-charcoal/60">Sign in to explore</span><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-sora-charcoal text-white transition group-hover:bg-sora-red"><ArrowRight size={17}/></span></div></Link>)}</div> : menuLoading ? <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{[1,2,3].map(i => <div key={i} className="h-96 animate-pulse rounded-2xl bg-sora-charcoal/10"/> )}</div> : foods.length ? <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{foods.slice(0, 6).map(food => <FoodCard key={food.id} food={food} onAdd={handleAdd}/>)}</div> : <div className="flex flex-col items-center border border-sora-charcoal/10 bg-white p-8 text-center"><p className="font-heading text-lg font-bold">{menuError || 'No featured dishes are available right now.'}</p>{menuError.includes('Sign in')&&<Link to="/login" className="btn btn-red mt-5">Sign in</Link>}</div>}
        </div>
      </section>

      <section className="bg-sora-charcoal py-24 text-white">
        <div className="max-w-7xl mx-auto px-5"><h2 className="section-title feature-heading text-center">Popular Categories</h2><div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">{visibleCategories.length ? visibleCategories.map(category => <Link key={category.id || category.name} to={isAuthenticated ? `/menu?category=${category.id}` : '/login'} state={isAuthenticated ? undefined : { from: '/menu' }} className="group relative isolate h-52 overflow-hidden rounded-2xl border border-white/10 bg-sora-charcoal shadow-[0_12px_35px_rgba(0,0,0,.2)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_45px_rgba(0,0,0,.35)]"><img className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" src={category.image} alt={category.name}/><span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent transition group-hover:from-black/75 group-hover:via-sora-red/20"/><span className="absolute left-4 top-4 rounded-full bg-sora-red px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white">Popular</span><span className="absolute bottom-5 left-5 right-16 text-left font-display text-xl font-bold text-white sm:text-2xl">{category.name}</span><span className="absolute bottom-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition group-hover:bg-sora-red"><ArrowRight size={17}/></span></Link>) : <p className="col-span-full py-4 text-center text-sm text-white/75">{menuLoading ? 'Loading categories...' : menuError || 'No categories are available right now.'}</p>}</div></div>
      </section>

      <section id="about" className="max-w-7xl mx-auto px-5 py-24 grid md:grid-cols-2 gap-14 items-center">
        <div className="relative"><img className="h-[520px] w-full rounded-[40px_40px_40px_8px] object-cover" src="https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=1100&q=85" alt="Lava Suchi sushi chef"/><div className="absolute -bottom-5 -right-3 hidden rounded-2xl bg-sora-red px-6 py-5 text-white shadow-xl md:block"><p className="font-display text-3xl">Made fresh</p><p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-white/70">Made with heart</p></div></div>
        <div><p className="text-xs font-bold tracking-[0.22em] text-sora-red">OUR STORY</p><h2 className="section-title mt-3 tracking-tight italic">Traditional craft.<br/><span className="text-sora-red">Modern joy.</span></h2><p className="mt-6 text-sora-charcoal/65 leading-8">At Lava Suchi, fresh ingredients and playful presentation come together for memorable meals. Whether it is a child's first sushi or a weekend family feast, every plate is made to delight.</p><div className="mt-8 grid grid-cols-3 gap-4">{[[Clock3,'Fresh Daily'],[Leaf,'Pure Ingredients'],[Utensils,'Made to Share']].map(([Icon,label]) => <div key={label} className="rounded-2xl border border-sora-charcoal/10 bg-white p-4 shadow-[0_8px_24px_rgba(23,23,23,.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(23,23,23,.1)]"><Icon className="text-sora-red" size={22}/><p className="mt-3 text-sm font-bold">{label}</p></div>)}</div></div>
      </section>

    </>
  )
}

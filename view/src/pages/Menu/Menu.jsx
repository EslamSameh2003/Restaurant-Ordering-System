import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, Search, Utensils } from 'lucide-react'
import FoodCard from '../../components/food/FoodCard.jsx'
import { categoryService, foodService } from '../../services/apiServices.js'
import { useCart } from '../../context/CartContext.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { publicCategories, publicMenuItems } from '../../data/publicMenu.js'

const publicMenuPreviews = publicMenuItems.map(item => ({
  ...item,
  id: item.name,
  categoryID: item.category,
}))

export default function Menu() {
  const { add } = useCart()
  const { isAuthenticated } = useAuth()
  const [foods, setFoods] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(isAuthenticated)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [params, setParams] = useSearchParams()
  const selected = params.get('category') || 'all'

  useEffect(() => {
    if (!isAuthenticated) {
      setFoods([])
      setCategories([])
      setError('')
      setLoading(false)
      return
    }

    setLoading(true)
    Promise.all([foodService.getAll(), categoryService.getAll()])
      .then(([f, c]) => { setFoods(f.data); setCategories(c.data) })
      .catch(e => setError(e?.response?.status === 401 ? 'Sign in to browse the live menu.' : e?.response?.data?.message || 'Unable to load the menu'))
      .finally(() => setLoading(false))
  }, [isAuthenticated])

  const visibleCategories = isAuthenticated ? categories : publicCategories
  const visibleFoods = isAuthenticated ? foods : publicMenuPreviews
  const filtered = useMemo(() => visibleFoods.filter(f =>
    (selected === 'all' || String(f.categoryID) === String(selected)) &&
    f.name.toLowerCase().includes(search.toLowerCase())
  ), [visibleFoods, selected, search])

  const handleAdd = async (food) => {
    if (!isAuthenticated) { window.location.href = '/login'; return }
    await add(food.id)
  }

  return (
    <div className="min-h-[70vh] bg-sora-cream">
      <div className="relative overflow-hidden bg-sora-charcoal text-white">
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 82% 18%, #C83E36 0, transparent 26%), radial-gradient(circle at 12% 100%, #344A3D 0, transparent 24%)' }}/>
        <div className="relative mx-auto grid max-w-7xl gap-8 px-5 py-14 md:grid-cols-[minmax(0,1fr)_20rem] md:items-end md:py-16">
          <div>
            <p className="page-kicker">Lava Suchi / Menu</p>
            <h1 className="mt-4 max-w-xl font-display text-[46px] leading-[0.95] sm:text-[52px] lg:text-[68px]"><span className="italic">Explore our</span><br/><span className="italic text-[#F2A68F]">menu.</span></h1>
            <p className="mt-3 max-w-lg text-sm leading-6 text-white/65">Fresh sushi, signature rolls, and Japanese favorites made to share.</p>
          </div>
          <div className="relative w-full">
            <Search aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-sora-charcoal/40" size={18}/>
            <input aria-label="Search menu" className="field rounded-full py-4 pl-11 shadow-lg shadow-black/10 focus:ring-4 focus:ring-sora-red/15" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search dishes..." />
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-5 py-10 md:py-14">
        <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
          <button onClick={() => setParams({})} className={`btn shrink-0 px-5 py-2.5 text-sm ${selected === 'all' ? 'btn-red' : 'border border-sora-beige bg-white hover:border-sora-red'}`}>All dishes</button>
          {visibleCategories.map(c => {
            const categoryValue = c.id ?? c.name
            return <button key={categoryValue} onClick={() => setParams({ category: categoryValue })} className={`btn shrink-0 px-5 py-2.5 text-sm ${selected === String(categoryValue) ? 'btn-red' : 'border border-sora-beige bg-white hover:border-sora-red'}`}>{c.name}</button>
          })}
        </div>
        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map(i => <div key={i} className="skeleton h-96 rounded-2xl"/>)}
          </div>
        ) : error ? (
          <div className="surface-card mt-8 flex flex-col items-center px-6 py-12 text-center md:px-12">
            <span className="mb-5 grid h-14 w-14 place-items-center rounded-full bg-sora-red/10 text-sora-red"><Utensils size={24}/></span>
            <h2 className="font-heading text-2xl font-bold">{error}</h2>
            {error.startsWith('Sign in') && <>
              <p className="mt-3 max-w-md text-sm leading-6 text-sora-charcoal/55">Sign in to explore the full menu and find your next favorite.</p>
              <Link to="/login" state={{ from: '/menu' }} className="btn btn-red mt-6">Sign in to continue <ArrowRight size={17}/></Link>
            </>}
          </div>
        ) : isAuthenticated ? (
          filtered.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map(food => <FoodCard key={food.id} food={food} onAdd={handleAdd}/>)}
            </div>
          ) : (
            <div className="surface-card mt-8 p-12 text-center">
              <h2 className="font-heading text-2xl font-bold">No dishes found</h2>
              <p className="mt-2 text-sora-charcoal/50">Try another search or category.</p>
            </div>
          )
        ) : filtered.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map(food => (
              <Link key={food.id} to="/login" state={{ from: '/menu' }} className="group overflow-hidden rounded-2xl border border-sora-charcoal/10 bg-white shadow-[0_12px_35px_rgba(23,23,23,.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_45px_rgba(23,23,23,.16)]">
                <div className="relative h-64 overflow-hidden">
                  <img className="h-full w-full object-cover transition duration-700 group-hover:scale-105" src={food.image} alt={food.name}/>
                  <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"/>
                  <span className="absolute left-5 top-5 rounded-full bg-sora-red px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white">Menu preview</span>
                  <h2 className="absolute bottom-5 left-5 right-5 font-display text-3xl font-bold text-white">{food.name}</h2>
                </div>
                <div className="flex items-center justify-between gap-3 p-5">
                  <span className="text-sm font-semibold text-sora-charcoal/60">Sign in to explore</span>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-sora-charcoal text-white transition group-hover:bg-sora-red"><ArrowRight size={17}/></span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="surface-card mt-8 p-12 text-center">
            <h2 className="font-heading text-2xl font-bold">No dishes found</h2>
            <p className="mt-2 text-sora-charcoal/50">Try another search or category.</p>
          </div>
        )}
      </div>
    </div>
  )
}

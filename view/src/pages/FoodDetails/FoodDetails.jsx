import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowRight, LockKeyhole, Minus, Plus, Utensils } from 'lucide-react'
import { foodService, categoryService } from '../../services/apiServices.js'
import { useCart } from '../../context/CartContext.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { money } from '../../utils/format.js'
import FoodImage from '../../components/food/FoodImage.jsx'

export default function FoodDetails() {
  const { id } = useParams()
  const [food, setFood] = useState(null)
  const [category, setCategory] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [error, setError] = useState('')
  const { isAuthenticated } = useAuth()
  const { add } = useCart()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isAuthenticated) {
      setFood(null)
      setCategory(null)
      setError('Sign in to view this dish.')
      return
    }

    setFood(null)
    setError('')
    foodService.getById(id).then(async ({ data }) => {
      setFood(data)
      if (data.categoryID) {
        try { const c = await categoryService.getById(data.categoryID); setCategory(c.data) } catch {}
      }
    }).catch(e => setError(e?.response?.status === 401 ? 'Sign in to view this dish.' : e?.response?.data?.message || 'Food not found'))
  }, [id, isAuthenticated])

  const handleAdd = async () => {
    if (!isAuthenticated) { navigate('/login', { state: { from: `/menu/${id}` } }); return }
    await add(food.id, quantity)
  }

  if (error) {
    const requiresSignIn = error.startsWith('Sign in')
    return (
      <div className="min-h-[65vh] bg-sora-cream px-5 py-20">
        <div className="surface-card mx-auto flex max-w-xl flex-col items-center p-8 text-center md:p-12">
          <span className="mb-5 grid h-14 w-14 place-items-center rounded-full bg-sora-red/10 text-sora-red">
            {requiresSignIn ? <LockKeyhole size={23}/> : <Utensils size={23}/>}
          </span>
          <p className="page-kicker mb-3">Lava Suchi / Menu</p>
          <h1 className="font-display text-4xl italic">{error}</h1>
          <p className="mt-3 max-w-md text-sm leading-6 text-sora-charcoal/55">
            {requiresSignIn ? 'Sign in to view the full dish details and start an order.' : 'This dish may no longer be available. Browse the menu to find another favorite.'}
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            {requiresSignIn && <Link to="/login" state={{ from: `/menu/${id}` }} className="btn btn-dark">Sign in to continue <ArrowRight size={17}/></Link>}
            <button className="btn btn-outline" onClick={() => navigate('/menu')}>Back to menu</button>
          </div>
        </div>
      </div>
    )
  }
  if (!food) return <div className="mx-auto max-w-7xl px-5 py-16"><div className="grid md:grid-cols-2 gap-10"><div className="skeleton h-[520px] rounded-3xl"/><div className="skeleton h-[420px] rounded-3xl"/></div></div>

  return (
    <div className="min-h-[70vh] bg-sora-cream">
      <div className="mx-auto max-w-7xl px-5 py-10 md:py-16">
        <button onClick={() => navigate('/menu')} className="mb-7 text-sm font-bold text-sora-charcoal/55 hover:text-sora-red">← Back to menu</button>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <FoodImage className="h-[420px] w-full rounded-3xl object-cover shadow-[0_24px_50px_rgba(23,23,23,.12)] md:h-[560px]" src={food.image} alt={food.name}/>
            <span className="absolute left-5 top-5 rounded-full bg-sora-cream px-4 py-2 text-xs font-bold uppercase tracking-wider text-sora-charcoal">{food.isAvailable === false ? 'Currently unavailable' : 'Made fresh to order'}</span>
          </div>
          <div className="surface-card p-7 md:p-10">
            <p className="page-kicker">{category?.name || 'Lava Suchi Selection'}</p>
            <h1 className="page-title text-5xl md:text-6xl">{food.name}</h1>
            <p className="mt-5 leading-7 text-sora-charcoal/60">{food.description || 'A carefully composed sushi dish prepared fresh with premium ingredients.'}</p>
            <div className="mt-8 flex items-center justify-between border-y border-sora-beige py-5"><span className="text-sm text-sora-charcoal/50">Price</span><span className="font-heading text-3xl font-bold text-sora-red">{money(food.price)}</span></div>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <div className="flex h-12 items-center rounded-full border border-sora-beige bg-sora-cream">
                <button className="px-4" onClick={() => setQuantity(q => Math.max(1, q - 1))} aria-label="Decrease quantity"><Minus size={16}/></button>
                <span className="w-8 text-center font-bold">{quantity}</span>
                <button className="px-4" onClick={() => setQuantity(q => q + 1)} aria-label="Increase quantity"><Plus size={16}/></button>
              </div>
              <button className="btn btn-red flex-1" onClick={handleAdd} disabled={food.isAvailable === false}>{food.isAvailable === false ? 'Unavailable' : 'Add to order'}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, ShoppingBag, UserRound, X } from 'lucide-react'
import { useAuth } from '../../context/AuthContext.jsx'
import { useCart } from '../../context/CartContext.jsx'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { isAuthenticated, user, logout, isAdmin } = useAuth()
  const { count } = useCart()
  const navigate = useNavigate()
  const location = useLocation()
  const leave = () => { logout(); navigate('/') }
  const links = [['Home', '/'], ['Menu', '/menu'], ['About', '/about'], ['Contact', '/contact']]
  const isActive = (label) => {
    if (label === 'Home') return location.pathname === '/' && !location.hash
    if (label === 'Menu') return location.pathname.startsWith('/menu')
    if (label === 'Login') return location.pathname === '/login'
    if (label === 'About' || label === 'Contact') return location.pathname === `/${label.toLowerCase()}`
    return false
  }
  const linkClass = (label) => `rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] transition-all duration-200 ${
    isActive(label)
      ? 'bg-sora-red text-white shadow-md shadow-sora-red/25'
      : 'text-white/70 hover:bg-white/10 hover:text-white'
  }`

  return (
    <header className="sticky top-0 z-50 bg-sora-charcoal text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5 h-20 flex items-center justify-between">
        <Link to="/" className="brand-name text-4xl md:text-5xl font-bold leading-none">Lava <span className="text-sora-red">Suchi</span></Link>
        <nav className="hidden md:flex items-center gap-2">
          {links.map(([label, path]) => <Link key={label} to={path} className={linkClass(label)} aria-current={isActive(label) ? 'page' : undefined}>{label}</Link>)}
          {isAdmin && <Link to="/admin" className="rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-white/70 transition-all hover:bg-white/10 hover:text-white">Dashboard</Link>}
        </nav>
        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <Link to="/orders" aria-label="Orders" className="icon-button hidden sm:inline-flex"><UserRound size={19}/></Link>
              <button onClick={leave} className="hidden sm:block text-sm font-bold">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className={`hidden sm:block ${linkClass('Login')}`} aria-current={isActive('Login') ? 'page' : undefined}>Login</Link>
              <Link to="/menu" className="hidden sm:block btn bg-sora-red text-white text-sm py-2.5 px-4">Order Now</Link>
            </>
          )}
          {isAuthenticated && <Link to="/cart" aria-label="Cart" className="icon-button relative"><ShoppingBag size={19}/>{count > 0 && <span className="cart-badge">{count}</span>}</Link>}
          <button className="md:hidden icon-button" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
        </div>
      </div>
      {open && <nav className="md:hidden px-5 pb-5 flex flex-col gap-3 bg-sora-charcoal border-t border-white/10">
        {links.map(([label, path]) => <Link key={label} to={path} onClick={() => setOpen(false)} className={linkClass(label)} aria-current={isActive(label) ? 'page' : undefined}>{label}</Link>)}
        {isAuthenticated ? <><Link to="/orders" onClick={() => setOpen(false)}>My Orders</Link>{isAdmin && <Link to="/admin">Admin Dashboard</Link>}<button onClick={leave} className="text-left py-2">Logout</button></> : <><Link to="/login">Login</Link><Link to="/register">Register</Link></>}
      </nav>}
    </header>
  )
}

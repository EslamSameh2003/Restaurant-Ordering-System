import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react'
import { AuthShell } from './Register.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { errorMessage } from '../../utils/format.js'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const submit = async e => {
    e.preventDefault(); setLoading(true); setError('')
    try {
      const user = await login(form)
      navigate(location.state?.from || (user.role === 'admin' ? '/admin' : '/'), { replace: true })
    } catch (e) { setError(errorMessage(e)) } finally { setLoading(false) }
  }
  return <AuthShell title="Welcome Back" titleClassName="brand-name text-5xl leading-tight" subtitle="Sign in to continue your Lava Suchi experience">
    <form onSubmit={submit} className="space-y-5">
      {error && <p role="alert" className="rounded-xl border border-sora-red/15 bg-sora-red/5 px-4 py-3 text-sm text-sora-red">{error}</p>}
      <label className="block">
        <span className="mb-2 block text-sm font-bold">Email address</span>
        <span className="relative block">
          <Mail aria-hidden="true" size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sora-charcoal/35"/>
          <input className="login-input" type="email" autoComplete="email" placeholder="you@example.com" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
        </span>
      </label>
      <label className="block">
        <span className="mb-2 block text-sm font-bold">Password</span>
        <span className="relative block">
          <LockKeyhole aria-hidden="true" size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sora-charcoal/35"/>
          <input className="login-input" type={showPassword ? 'text' : 'password'} autoComplete="current-password" placeholder="Enter your password" minLength={8} required value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>
          <button type="button" onClick={()=>setShowPassword(value=>!value)} aria-label={showPassword ? 'Hide password' : 'Show password'} className="absolute right-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full text-sora-charcoal/45 transition hover:bg-sora-beige/60 hover:text-sora-charcoal">
            {showPassword ? <EyeOff size={17}/> : <Eye size={17}/>}
          </button>
        </span>
      </label>
      <button className="btn btn-dark mt-2 w-full py-4" disabled={loading}>{loading ? 'Signing in...' : <>Sign in <ArrowRight size={17}/></>}</button>
      <p className="text-center text-sm text-sora-charcoal/60">New to Lava Suchi? <Link to="/register" className="font-bold text-sora-red hover:underline">Create account</Link></p>
    </form>
  </AuthShell>
}

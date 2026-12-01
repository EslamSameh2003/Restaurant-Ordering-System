import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, Phone, UserRound } from 'lucide-react'
import { useAuth } from '../../context/AuthContext.jsx'
import { errorMessage } from '../../utils/format.js'

export function AuthShell({ title, titleClassName, subtitle, children }) {
  return <div className="grid min-h-[720px] bg-sora-cream md:grid-cols-2">
    <div className="relative hidden min-h-[720px] overflow-hidden bg-sora-charcoal md:block">
      <img className="absolute inset-0 h-full w-full object-cover opacity-65" src="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1000&q=85" alt="Fresh sushi platter"/>
      <div className="absolute inset-0 bg-gradient-to-t from-sora-charcoal/90 via-sora-charcoal/15 to-sora-charcoal/20"/>
      <div className="absolute left-10 top-10 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/20 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/85 backdrop-blur lg:left-16"><span className="h-2 w-2 rounded-full bg-sora-red"/>Fresh Japanese favorites</div>
      <div className="absolute inset-x-0 bottom-0 p-10 text-white lg:p-16"><div className="brand-name text-5xl">Lava Suchi</div><p className="mt-4 max-w-md font-heading text-4xl font-semibold leading-tight">A little joy in every roll.</p><p className="mt-4 max-w-sm text-sm leading-6 text-white/70">Fresh Japanese favorites made for sharing, delivered right to you.</p></div>
    </div>
    <div className="flex items-center px-5 py-12 md:px-10 lg:px-16">
      <div className="surface-card mx-auto w-full max-w-md p-7 md:p-10">
        <p className="page-kicker">Lava Suchi / Your account</p><h1 className={titleClassName || 'mt-3 font-heading text-4xl font-bold tracking-tight'}>{title}</h1><p className="mt-2 mb-8 text-sm text-sora-charcoal/55">{subtitle}</p>{children}
      </div>
    </div>
  </div>
}

export default function Register() {
  const [form,setForm]=useState({username:'',email:'',password:'',phone:''})
  const [error,setError]=useState('')
  const [loading,setLoading]=useState(false)
  const [success,setSuccess]=useState(false)
  const [showPassword,setShowPassword]=useState(false)
  const { register }=useAuth()
  const navigate=useNavigate()
  const submit=async e=>{e.preventDefault();setLoading(true);setError('');try{await register({...form, phone:form.phone||undefined});setSuccess(true);setTimeout(()=>navigate('/login'),800)}catch(e){setError(errorMessage(e))}finally{setLoading(false)}}
  return <AuthShell title="Create Account" titleClassName="brand-name text-5xl leading-tight" subtitle="Create an account for effortless ordering">
    <form onSubmit={submit} className="space-y-4">
      {error&&<p role="alert" className="rounded-xl border border-sora-red/15 bg-sora-red/5 px-4 py-3 text-sm text-sora-red">{error}</p>}
      {success&&<p role="status" className="rounded-xl border border-sora-green/15 bg-sora-green/5 px-4 py-3 text-sm text-sora-green">Account created. Redirecting...</p>}
      <label className="block">
        <span className="mb-2 block text-sm font-bold">Username</span>
        <span className="relative block"><UserRound aria-hidden="true" size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sora-charcoal/35"/>
          <input className="login-input" autoComplete="username" placeholder="Choose a username" minLength={3} maxLength={30} required value={form.username} onChange={e=>setForm({...form,username:e.target.value})}/>
        </span>
      </label>
      <label className="block">
        <span className="mb-2 block text-sm font-bold">Email address</span>
        <span className="relative block"><Mail aria-hidden="true" size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sora-charcoal/35"/>
          <input className="login-input" type="email" autoComplete="email" placeholder="you@example.com" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
        </span>
      </label>
      <label className="block">
        <span className="mb-2 block text-sm font-bold">Password</span>
        <span className="relative block"><LockKeyhole aria-hidden="true" size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sora-charcoal/35"/>
          <input className="login-input" type={showPassword?'text':'password'} autoComplete="new-password" placeholder="Create a password" minLength={8} required value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>
          <button type="button" onClick={()=>setShowPassword(value=>!value)} aria-label={showPassword?'Hide password':'Show password'} className="absolute right-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full text-sora-charcoal/45 transition hover:bg-sora-beige/60 hover:text-sora-charcoal">{showPassword?<EyeOff size={17}/>:<Eye size={17}/>}</button>
        </span>
      </label>
      <label className="block">
        <span className="mb-2 block text-sm font-bold">Phone <span className="font-normal text-sora-charcoal/45">(optional)</span></span>
        <span className="relative block"><Phone aria-hidden="true" size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sora-charcoal/35"/>
          <input className="login-input" type="tel" autoComplete="tel" placeholder="Your phone number" pattern="[0-9+]{8,20}" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/>
        </span>
      </label>
      <button className="btn btn-dark mt-2 w-full py-4" disabled={loading}>{loading?'Creating account...':<>Create account <ArrowRight size={17}/></>}</button>
      <p className="text-center text-sm text-sora-charcoal/60">Already have an account? <Link to="/login" className="font-bold text-sora-red hover:underline">Sign in</Link></p>
    </form>
  </AuthShell>
}

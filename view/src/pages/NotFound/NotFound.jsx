import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="flex min-h-[65vh] items-center justify-center bg-sora-cream px-5 py-16">
      <div className="surface-card w-full max-w-2xl p-8 text-center md:p-14">
        <p className="page-kicker">Lava Suchi / Page not found</p>
        <p className="mt-3 font-display text-8xl leading-none text-sora-red md:text-9xl">404</p>
        <h1 className="mt-5 font-display text-4xl italic md:text-5xl">This page got lost.</h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-sora-charcoal/55">The page you’re looking for isn’t here. Let’s get you back to something delicious.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn btn-dark"><ArrowUpLeft size={17}/> Go home</Link>
          <Link to="/menu" className="btn btn-red">Explore the menu <ArrowRight size={17}/></Link>
        </div>
      </div>
    </div>
  )
}

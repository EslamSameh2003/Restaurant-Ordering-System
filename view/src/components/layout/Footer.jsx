import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'

export default function Footer() {
  return (
    <footer id="contact" className="bg-sora-charcoal text-white">
      <div className="max-w-7xl mx-auto px-5 py-14 grid md:grid-cols-[1.5fr_1fr_1fr] gap-10">
        <div><div className="brand-name text-5xl font-bold">Lava Suchi<span className="text-sora-red">.</span></div><p className="mt-4 max-w-sm text-white/60">Authentic Japanese flavors, composed with precision and delivered fresh.</p></div>
        <div><h3 className="footer-title">Visit</h3><p className="footer-line"><MapPin size={16}/> 88 Sakura Avenue</p><a className="footer-line transition hover:text-sora-red" href="tel:+15550147788"><Phone size={16}/> +1 555 014 7788</a><a className="footer-line transition hover:text-sora-red" href="mailto:hello@lavasuchi.com"><Mail size={16}/> hello@lavasuchi.com</a></div>
        <div><h3 className="footer-title">Explore</h3><div className="flex flex-col gap-3 text-white/70"><Link className="transition hover:text-sora-red" to="/menu">Our Menu</Link><Link className="transition hover:text-sora-red" to="/orders">My Orders</Link><Link className="transition hover:text-sora-red" to="/about">Our Story</Link><Link className="transition hover:text-sora-red" to="/contact">Contact us</Link></div></div>
      </div>
      <div className="border-t border-white/10 text-center py-5 text-xs text-white/40">© 2026 Lava Suchi. Crafted for the art of dining.</div>
    </footer>
  )
}

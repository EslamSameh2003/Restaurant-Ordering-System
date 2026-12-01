import { Link } from 'react-router-dom'
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react'

const contactOptions = [
  { Icon: Phone, label: 'Call us', value: '+1 555 014 7788', href: 'tel:+15550147788', note: 'Speak with our team' },
  { Icon: Mail, label: 'Email us', value: 'hello@lavasuchi.com', href: 'mailto:hello@lavasuchi.com', note: 'We would love to hear from you' },
  { Icon: MapPin, label: 'Visit us', value: '88 Sakura Avenue', note: 'Come by and say hello' },
]

export default function Contact() {
  return (
    <div className="min-h-[70vh] bg-sora-cream">
      <section className="relative overflow-hidden bg-sora-charcoal text-white">
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 82% 18%, #C83E36 0, transparent 26%), radial-gradient(circle at 12% 100%, #344A3D 0, transparent 24%)' }}/>
        <div className="relative mx-auto max-w-7xl px-5 py-16 md:py-20">
          <p className="page-kicker">Contact / Lava Suchi</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl italic leading-tight sm:text-6xl md:text-7xl">Let’s talk.</h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/70">Questions about the menu or your visit? Reach out and we’ll be happy to help.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 md:py-16">
        <div className="grid gap-5 md:grid-cols-3">
          {contactOptions.map(({ Icon, label, value, href, note }) => {
            const content = (
              <>
                <span className="grid h-12 w-12 place-items-center rounded-full bg-sora-red/10 text-sora-red"><Icon size={22}/></span>
                <h2 className="mt-5 font-heading text-lg font-bold">{label}</h2>
                <p className="mt-2 break-words font-semibold text-sora-charcoal">{value}</p>
                <p className="mt-2 text-sm text-sora-charcoal/55">{note}</p>
              </>
            )
            const className = 'surface-card block p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(23,23,23,.12)]'
            return href
              ? <a key={label} className={className} href={href}>{content}</a>
              : <article key={label} className={className}>{content}</article>
          })}
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl bg-white p-6 shadow-[0_8px_24px_rgba(23,23,23,.05)] sm:flex-row sm:items-center md:p-8">
          <div>
            <p className="page-kicker">Ready to order?</p>
            <h2 className="mt-2 font-display text-3xl italic">Find your next favorite.</h2>
          </div>
          <Link to="/menu" className="btn btn-dark">Explore the menu <ArrowRight size={17}/></Link>
        </div>
      </section>
    </div>
  )
}

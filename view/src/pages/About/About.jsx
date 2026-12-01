import { Link } from 'react-router-dom'
import { Clock3, Leaf, Utensils } from 'lucide-react'

const values = [
  { Icon: Clock3, title: 'Fresh Daily', text: 'Prepared fresh for the moments worth sharing.' },
  { Icon: Leaf, title: 'Pure Ingredients', text: 'Thoughtful ingredients in every roll.' },
  { Icon: Utensils, title: 'Made to Share', text: 'Japanese favorites for gathering around the table.' },
]

export default function About() {
  return (
    <div className="bg-sora-cream">
      <section className="relative overflow-hidden bg-sora-charcoal text-white">
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 82% 18%, #C83E36 0, transparent 26%), radial-gradient(circle at 12% 100%, #344A3D 0, transparent 24%)' }}/>
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 md:py-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="page-kicker">Our story / Lava Suchi</p>
            <h1 className="mt-4 font-display text-[46px] leading-[0.95] sm:text-[52px] lg:text-[50px]">
              <span className="italic">Traditional craft.</span><br/>
              <span className="italic text-[#F2A68F]">Modern joy.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-white/70">
              At Lava Suchi, fresh ingredients and playful presentation come together for memorable meals. From a first taste of sushi to a family feast, every plate is made to delight.
            </p>
            <Link to="/menu" className="btn btn-red mt-8">Explore the menu</Link>
          </div>
          <div className="relative">
            <img className="h-[360px] w-full rounded-3xl object-cover shadow-2xl md:h-[500px]" src="https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=1100&q=85" alt="A fresh assortment of sushi"/>
            <div className="absolute -bottom-4 right-4 rounded-2xl bg-sora-red px-5 py-4 text-white shadow-xl md:-right-4">
              <p className="font-display text-2xl">Made fresh</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-white/75">Made with heart</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:py-20">
        <div className="mb-9 text-center">
          <p className="page-kicker">The Lava Suchi difference</p>
          <h2 className="mt-3 font-display text-4xl italic md:text-5xl">Good food brings us together.</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {values.map(({ Icon, title, text }) => (
            <article key={title} className="rounded-2xl border border-sora-charcoal/10 bg-white p-6 shadow-[0_8px_24px_rgba(23,23,23,.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(23,23,23,.1)]">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-sora-red/10 text-sora-red"><Icon size={22}/></span>
              <h3 className="mt-5 font-heading text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-sora-charcoal/55">{text}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function PackageCard({ item }) {
  return (
    <article className="group overflow-hidden rounded-2xl bg-white shadow-md transition duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-64 overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="h-full w-full object-cover transition duration-300 ease-in-out group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f2a44]/70 to-transparent" />
        <p className="absolute bottom-4 left-4 text-sm font-semibold text-white">
          {item.duration}
        </p>
      </div>

      <div className="space-y-4 p-6">
        <div>
          <h3 className="font-playfair text-2xl text-brand-navy">{item.title}</h3>
          <p className="mt-1 text-sm text-slate-500">Starting from {item.startingPrice}</p>
        </div>

        <ul className="space-y-2 text-sm text-slate-600">
          {item.highlights.map((highlight) => (
            <li key={highlight} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" />
              {highlight}
            </li>
          ))}
        </ul>

        <Link
          to={`/packages/${item.slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-navy transition hover:text-brand-gold"
        >
          View Journey <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  )
}

import { Link } from 'react-router-dom'
import { Compass, ShieldCheck, Sparkles, Users } from 'lucide-react'
import { packages } from '../data/packages'
import PackageCard from '../components/PackageCard'
import SectionReveal from '../components/SectionReveal'

const featured = packages.slice(0, 5)

const services = [
  'Visa guidance and documentation support',
  'International flights with curated schedules',
  'Luxury hotels and villa selections',
  'Private transfers and local experiences',
]

export default function HomePage() {
  return (
    <>
      <section className="relative min-h-[80vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1503220317375-aaad61436b1b?auto=format&fit=crop&w=1920&q=80"
          alt="Luxury travel destinations"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />

        <div className="relative mx-auto flex min-h-[80vh] max-w-7xl flex-col justify-center px-6 py-20 text-white">
          <p className="mb-5 inline-flex w-fit rounded-full border border-white/30 px-4 py-2 text-xs uppercase tracking-[0.22em]">
            A Passport to Effortless Journeys
          </p>
          <h1 className="max-w-3xl font-playfair text-5xl leading-tight md:text-6xl">
            Explore the World with Confidence
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-100 md:text-lg">
            Luxury journeys crafted with care, precision, and personal attention for families,
            couples, honeymooners, and corporate travelers.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/packages" className="btn-primary">
              Explore Packages
            </Link>
            <Link to="/custom-tours" className="btn-outline-light">
              Plan My Trip
            </Link>
          </div>
        </div>
      </section>

      <SectionReveal className="section-padding">
        <div className="container-base">
          <h2 className="section-title">Featured Journeys</h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            Thoughtfully curated itineraries with concierge-level support from visa assistance to
            hotel and flight coordination.
          </p>
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((item) => (
              <PackageCard key={item.slug} item={item} />
            ))}
          </div>
        </div>
      </SectionReveal>

      <SectionReveal className="section-padding bg-brand-sky">
        <div className="container-base grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="section-title">Why Travel With TCS</h2>
            <p className="mt-4 text-slate-600">
              Your travel advisor handles every detail so you can focus on moments, not logistics.
              The experience is personal, responsive, and built for peace of mind.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="feature-box">
                <ShieldCheck size={20} className="text-brand-gold" />
                <p>Safe and dependable planning</p>
              </div>
              <div className="feature-box">
                <Sparkles size={20} className="text-brand-gold" />
                <p>Pampered luxury experiences</p>
              </div>
              <div className="feature-box">
                <Users size={20} className="text-brand-gold" />
                <p>Family and group expertise</p>
              </div>
              <div className="feature-box">
                <Compass size={20} className="text-brand-gold" />
                <p>Curated global destinations</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-lg">
            <h3 className="font-playfair text-3xl text-brand-navy">Travel Services</h3>
            <ul className="mt-6 space-y-4 text-slate-600">
              {services.map((service) => (
                <li key={service} className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-brand-gold" />
                  {service}
                </li>
              ))}
            </ul>
            <Link to="/contact" className="btn-primary mt-8 inline-flex">
              Speak With a Travel Expert
            </Link>
          </div>
        </div>
      </SectionReveal>

      <SectionReveal className="section-padding">
        <div className="container-base rounded-3xl bg-brand-navy px-8 py-14 text-white md:px-12">
          <h2 className="font-playfair text-4xl">Start Planning My Journey</h2>
          <p className="mt-4 max-w-2xl text-slate-200">
            Share your destination, dates, and preferences. We will build a personalized itinerary
            that feels effortless from day one.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/custom-tours" className="btn-primary">
              Start Planning My Trip
            </Link>
            <Link to="/contact" className="btn-outline-light">
              Call Concierge Team
            </Link>
          </div>
        </div>
      </SectionReveal>
    </>
  )
}

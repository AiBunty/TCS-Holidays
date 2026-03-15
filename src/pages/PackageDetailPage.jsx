import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { packages } from '../data/packages'
import SectionReveal from '../components/SectionReveal'

export default function PackageDetailPage() {
  const { slug } = useParams()

  const selectedPackage = useMemo(
    () => packages.find((item) => item.slug === slug),
    [slug],
  )

  if (!selectedPackage) {
    return (
      <section className="section-padding">
        <div className="container-base rounded-3xl bg-white p-10 text-center shadow-md">
          <h1 className="font-playfair text-4xl text-brand-navy">Journey Not Found</h1>
          <p className="mt-4 text-slate-600">Please explore available packages to continue.</p>
          <Link to="/packages" className="btn-primary mt-8 inline-flex">
            Back to Packages
          </Link>
        </div>
      </section>
    )
  }

  return (
    <>
      <section className="relative min-h-[55vh] overflow-hidden">
        <img
          src={selectedPackage.image}
          alt={selectedPackage.title}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30" />

        <div className="relative mx-auto flex min-h-[55vh] max-w-7xl flex-col justify-end px-6 py-16 text-white">
          <p className="eyebrow border-white/40 bg-white/10 text-white">{selectedPackage.category}</p>
          <h1 className="mt-4 font-playfair text-5xl md:text-6xl">{selectedPackage.title}</h1>
          <p className="mt-4 text-slate-200">{selectedPackage.duration} | {selectedPackage.startingPrice}</p>
        </div>
      </section>

      <SectionReveal className="section-padding">
        <div className="container-base grid gap-8 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-7 shadow-md md:col-span-2">
            <h2 className="section-title">Overview</h2>
            <p className="mt-4 text-slate-600">{selectedPackage.overview}</p>

            <h3 className="mt-8 font-playfair text-3xl text-brand-navy">Highlights</h3>
            <ul className="mt-4 space-y-3 text-slate-600">
              {selectedPackage.highlights.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-brand-gold" />
                  {item}
                </li>
              ))}
            </ul>

            <h3 className="mt-8 font-playfair text-3xl text-brand-navy">Itinerary Snapshot</h3>
            <ol className="mt-4 space-y-3 text-slate-600">
              {selectedPackage.itinerary.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>

            <h3 className="mt-8 font-playfair text-3xl text-brand-navy">Inclusions</h3>
            <ul className="mt-4 space-y-3 text-slate-600">
              {selectedPackage.inclusions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <aside className="rounded-2xl bg-brand-sky p-7 shadow-md">
            <h3 className="font-playfair text-3xl text-brand-navy">Inquiry</h3>
            <form className="mt-5 space-y-4">
              <input className="input-field" placeholder="Your Name" />
              <input className="input-field" placeholder="Email Address" type="email" />
              <input className="input-field" placeholder="Phone Number" />
              <textarea className="input-field min-h-28" placeholder="Tell us your travel preferences" />
              <button className="btn-primary w-full" type="button">
                Start Planning My Journey
              </button>
            </form>
          </aside>
        </div>
      </SectionReveal>

      <SectionReveal className="section-padding pt-0">
        <div className="container-base">
          <h2 className="section-title">Gallery</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {selectedPackage.gallery.map((image) => (
              <img
                key={image}
                src={image}
                alt="Travel gallery"
                className="h-64 w-full rounded-2xl object-cover"
              />
            ))}
          </div>
        </div>
      </SectionReveal>
    </>
  )
}

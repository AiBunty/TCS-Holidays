import SectionReveal from '../components/SectionReveal'

export default function CustomToursPage() {
  return (
    <>
      <section className="inner-hero">
        <div className="container-base">
          <p className="eyebrow">Custom Tours</p>
          <h1 className="page-title">Design My Trip</h1>
          <p className="mt-5 max-w-3xl text-slate-600">
            Tell us what your ideal journey looks like. We design everything around your dates,
            preferences, and comfort level.
          </p>
        </div>
      </section>

      <SectionReveal className="section-padding">
        <div className="container-base grid gap-8 md:grid-cols-2">
          <form className="rounded-3xl bg-white p-8 shadow-lg">
            <h2 className="section-title">Start Planning</h2>
            <div className="mt-6 space-y-4">
              <input className="input-field" placeholder="1. Destination" />
              <input className="input-field" type="date" placeholder="2. Travel Dates" />
              <input className="input-field" placeholder="3. Number of Travelers" />
              <select className="input-field" defaultValue="">
                <option value="" disabled>
                  4. Budget Range
                </option>
                <option>INR 1L - INR 2L</option>
                <option>INR 2L - INR 5L</option>
                <option>INR 5L - INR 10L</option>
                <option>INR 10L+</option>
              </select>
              <textarea className="input-field min-h-28" placeholder="5. Preferences" />
              <button className="btn-primary w-full" type="button">
                Start Planning My Trip
              </button>
            </div>
          </form>

          <div className="rounded-3xl bg-brand-sky p-8">
            <h3 className="font-playfair text-3xl text-brand-navy">Calendar Booking</h3>
            <p className="mt-4 text-slate-600">
              Prefer a direct consultation? Reserve a planning call with Tejas for itinerary
              walkthrough, budgeting, and destination guidance.
            </p>
            <div className="mt-6 rounded-2xl border border-dashed border-brand-navy/40 bg-white p-6 text-center">
              <p className="font-semibold text-brand-navy">Tejas Sejpal - Concierge Consultation</p>
              <p className="mt-2 text-sm text-slate-500">Mon-Sat | 10:00 AM to 7:00 PM IST</p>
              <button className="btn-primary mt-6" type="button">
                Book Calendar Session
              </button>
            </div>
          </div>
        </div>
      </SectionReveal>
    </>
  )
}

import SectionReveal from '../components/SectionReveal'

export default function HotelsPage() {
  return (
    <>
      <section className="inner-hero">
        <div className="container-base">
          <p className="eyebrow">Luxury Stays</p>
          <h1 className="page-title">Hotel Booking Assistance</h1>
          <p className="mt-5 max-w-3xl text-slate-600">
            From beachfront villas to city icons, we shortlist refined properties aligned with your
            budget, style, and travel purpose.
          </p>
        </div>
      </section>

      <SectionReveal className="section-padding">
        <div className="container-base grid gap-8 md:grid-cols-2">
          <div className="rounded-3xl bg-white p-8 shadow-md">
            <h2 className="section-title">What We Curate</h2>
            <ul className="mt-6 space-y-3 text-slate-600">
              <li>Luxury resorts and boutique properties</li>
              <li>Family-focused stays with activity access</li>
              <li>Corporate hotel blocks and group rates</li>
              <li>Honeymoon amenities and room upgrades</li>
            </ul>
          </div>

          <form className="rounded-3xl bg-brand-sky p-8 shadow-md">
            <h3 className="font-playfair text-3xl text-brand-navy">Share Stay Preferences</h3>
            <div className="mt-5 space-y-4">
              <input className="input-field" placeholder="Destination" />
              <input className="input-field" type="date" placeholder="Check-in" />
              <input className="input-field" type="date" placeholder="Check-out" />
              <input className="input-field" placeholder="Guests and Rooms" />
              <textarea className="input-field min-h-28" placeholder="Preferred hotel style or amenities" />
              <button className="btn-primary w-full" type="button">
                Speak With a Travel Expert
              </button>
            </div>
          </form>
        </div>
      </SectionReveal>
    </>
  )
}

import SectionReveal from '../components/SectionReveal'

export default function AboutPage() {
  return (
    <>
      <section className="inner-hero">
        <div className="container-base">
          <p className="eyebrow">Our Story</p>
          <h1 className="page-title">Travel Planning, Handled Personally</h1>
          <p className="mt-5 max-w-3xl text-slate-600">
            TCS World Holidays was built on one promise: every traveler deserves a journey that
            feels expertly managed, deeply personal, and beautifully effortless.
          </p>
        </div>
      </section>

      <SectionReveal className="section-padding">
        <div className="container-base grid gap-10 md:grid-cols-2">
          <div className="rounded-3xl bg-white p-8 shadow-md">
            <h2 className="section-title">Founder</h2>
            <p className="mt-5 text-3xl font-playfair text-brand-navy">Tejas Sejpal</p>
            <p className="mt-1 text-sm text-slate-500">Founder - TCS World Holidays</p>
            <p className="mt-6 text-slate-600">
              Tejas believes that premium travel should feel smooth and personal. From visa
              paperwork to final check-in, every stage is coordinated with meticulous attention.
            </p>
          </div>

          <div className="rounded-3xl bg-brand-sky p-8">
            <h2 className="section-title">Why Choose Us</h2>
            <ul className="mt-6 space-y-4 text-slate-600">
              <li>Personal advisory model, not a generic booking flow</li>
              <li>Complete support for visas, flights, hotels, and experiences</li>
              <li>Confidence-focused planning for Indian outbound travelers</li>
              <li>Care-driven service for honeymoon, family, and corporate travel</li>
            </ul>
          </div>
        </div>
      </SectionReveal>
    </>
  )
}

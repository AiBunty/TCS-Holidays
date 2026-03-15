import SectionReveal from '../components/SectionReveal'

export default function FlightsPage() {
  return (
    <>
      <section className="inner-hero">
        <div className="container-base">
          <p className="eyebrow">Flight Concierge</p>
          <h1 className="page-title">Request Flight Quote</h1>
          <p className="mt-5 max-w-3xl text-slate-600">
            We handle route options, preferred timings, and premium fare strategies for your
            international and domestic journeys.
          </p>
        </div>
      </section>

      <SectionReveal className="section-padding">
        <div className="container-base rounded-3xl bg-white p-8 shadow-lg">
          <form className="grid gap-5 md:grid-cols-2">
            <input className="input-field" placeholder="Departure City" />
            <input className="input-field" placeholder="Destination" />
            <input className="input-field" type="date" placeholder="Departure Date" />
            <input className="input-field" type="date" placeholder="Return Date" />
            <input className="input-field" placeholder="Travelers" />
            <select className="input-field" defaultValue="">
              <option value="" disabled>
                Cabin Preference
              </option>
              <option>Economy</option>
              <option>Premium Economy</option>
              <option>Business</option>
              <option>First</option>
            </select>
            <textarea
              className="input-field min-h-28 md:col-span-2"
              placeholder="Any airline or timing preferences"
            />
            <button type="button" className="btn-primary md:col-span-2 md:w-fit">
              Request Flight Quote
            </button>
          </form>
        </div>
      </SectionReveal>
    </>
  )
}

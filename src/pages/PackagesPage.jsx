import { useMemo, useState } from 'react'
import PackageCard from '../components/PackageCard'
import SectionReveal from '../components/SectionReveal'
import { packageCategories, packages } from '../data/packages'

export default function PackagesPage() {
  const [category, setCategory] = useState('All')

  const filteredPackages = useMemo(() => {
    if (category === 'All') {
      return packages
    }
    return packages.filter((item) => item.category === category)
  }, [category])

  return (
    <>
      <section className="inner-hero">
        <div className="container-base">
          <p className="eyebrow">Curated Destinations</p>
          <h1 className="page-title">Discover Possibilities</h1>
          <p className="mt-5 max-w-3xl text-slate-600">
            Browse journeys across domestic escapes, international vacations, honeymoon stories,
            and group-ready itineraries.
          </p>
        </div>
      </section>

      <SectionReveal className="section-padding pt-8">
        <div className="container-base">
          <div className="mb-8 flex flex-wrap gap-3">
            {packageCategories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`rounded-full px-5 py-2 text-sm transition ${
                  category === item
                    ? 'bg-brand-navy text-white'
                    : 'bg-white text-slate-600 hover:bg-brand-sky'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredPackages.map((item) => (
              <PackageCard key={item.slug} item={item} />
            ))}
          </div>
        </div>
      </SectionReveal>
    </>
  )
}

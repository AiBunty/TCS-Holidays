import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import SectionReveal from '../components/SectionReveal'

const contacts = [
  { icon: Phone, label: 'Phone', value: '+91 98765 43210' },
  { icon: MessageCircle, label: 'WhatsApp', value: '+91 98765 43210' },
  { icon: Mail, label: 'Email', value: 'hello@tcsworldholidays.com' },
  { icon: MapPin, label: 'Address', value: 'Mumbai, Maharashtra, India' },
]

export default function ContactPage() {
  return (
    <>
      <section className="inner-hero">
        <div className="container-base">
          <p className="eyebrow">Get In Touch</p>
          <h1 className="page-title">Speak With a Travel Expert</h1>
          <p className="mt-5 max-w-3xl text-slate-600">
            Reach out through your preferred channel and our team will help you plan a smooth,
            premium, and personalized journey.
          </p>
        </div>
      </section>

      <SectionReveal className="section-padding">
        <div className="container-base grid gap-8 md:grid-cols-2">
          <div className="rounded-3xl bg-white p-8 shadow-md">
            <h2 className="section-title">Contact Methods</h2>
            <div className="mt-6 space-y-4">
              {contacts.map((item) => (
                <div key={item.label} className="flex items-center gap-4 rounded-2xl bg-brand-sky p-4">
                  <item.icon className="text-brand-gold" />
                  <div>
                    <p className="font-semibold text-brand-navy">{item.label}</p>
                    <p className="text-sm text-slate-600">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form className="rounded-3xl bg-brand-navy p-8 shadow-md">
            <h3 className="font-playfair text-3xl text-white">Start Planning My Journey</h3>
            <div className="mt-6 space-y-4">
              <input className="input-field input-dark" placeholder="Your Name" />
              <input className="input-field input-dark" placeholder="Email" type="email" />
              <input className="input-field input-dark" placeholder="Phone" />
              <textarea className="input-field input-dark min-h-28" placeholder="Travel goals and preferences" />
              <button className="btn-primary w-full" type="button">
                Speak With a Travel Expert
              </button>
            </div>
          </form>
        </div>
      </SectionReveal>

      <SectionReveal className="section-padding pt-0">
        <div className="container-base overflow-hidden rounded-3xl border border-[#d6deea] bg-white shadow-md">
          <iframe
            title="TCS World Holidays Location"
            src="https://www.google.com/maps?q=Mumbai%2C%20Maharashtra&output=embed"
            className="h-[420px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </SectionReveal>
    </>
  )
}

import React from 'react';
import { Mail, Phone, MapPin, MessageSquare, Clock, ArrowRight } from 'lucide-react';
import ContactForm from '@/components/contact/ContactForm';

export const metadata = {
  title: 'Contact Us — Start a Project | B Growth Solutions',
  description: 'Get in touch with B Growth Solutions in Hyderabad. Direct founder line, transparent pricing, and fast response times.',
};

const contactDetails = [
  { icon: Mail, label: 'Official Studio Email', value: 'contact@bgrowthagency.com', href: 'mailto:contact@bgrowthagency.com' },
  { icon: Phone, label: 'Direct Agency Line', value: '+91 93922 41180', href: 'tel:+919392241180' },
  { icon: MessageSquare, label: 'Instant WhatsApp Desk', value: '+91 93922 41180', href: 'https://wa.me/919392241180?text=Hi%20Adharsh,%20I%20am%20interested%20in%20partnering%20with%20B%20Growth%20Agency.' },
  { icon: MapPin, label: 'Headquarters', value: 'HITEC City, Hyderabad, TG, India', href: 'https://maps.google.com/?q=HITEC+City+Hyderabad' },
];

const hours = [
  { day: 'Monday – Friday', time: '9:00 AM – 7:00 PM IST' },
  { day: 'Saturday', time: '10:00 AM – 4:00 PM IST' },
  { day: 'Sunday', time: 'Direct WhatsApp Line Monitored' },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">

      {/* ================================================================
          HERO — Cobalt-to-Ice-Blue Shaded Gradient & Ambient Sky Dots
          ================================================================ */}
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#106CD9_0%,#3A90FD_40%,#7FBAFE_70%,#EDF7FF_100%)] pt-32 sm:pt-36 pb-24 sm:pb-32">
        {/* Ambient Sky Dots */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.35) 1.25px, transparent 1.25px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#EDF3FF] to-transparent"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="font-sans text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold leading-[1.06] tracking-[-0.03em] text-white">
              Let&apos;s Build<br />
              <span className="italic font-normal text-blue-100">Something Great.</span>
            </h1>

            <p className="text-white/90 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto font-normal">
              Direct communication, itemized proposals within 24 hours, and honest strategic advisory from Founder Adharsh Katari. Zero junior account managers.
            </p>
          </div>
        </div>
      </section>

      {/* ================================================================
          CONTACT CHANNELS & FORM GRID — Soft Sky-Blue Backdrop
          ================================================================ */}
      <section className="bg-gradient-to-b from-[#EDF3FF] via-[#F4F8FF] to-[#F8FAFF] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">

            {/* Left: Contact Channels */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <div className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#1853CF] mb-2">
                  DIRECT CHANNELS
                </div>
                <h2 className="text-3xl sm:text-4xl font-semibold text-[#0B1420] tracking-[-0.025em]">
                  Reach Out Directly.
                </h2>
              </div>

              <div className="space-y-3.5">
                {contactDetails.map((item, i) => (
                  <a
                    key={i}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-blue-200/70 shadow-[0_6px_20px_rgba(24,83,207,0.05)] hover:border-[#1853CF]/50 hover:shadow-[0_12px_32px_rgba(24,83,207,0.1)] transition-all group"
                  >
                    <div className="w-11 h-11 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[#1853CF] transition-colors">
                      <item.icon className="w-5 h-5 text-[#1853CF] group-hover:text-white transition-colors" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{item.label}</div>
                      <div className="text-xs sm:text-sm font-semibold text-[#0B1420] truncate">{item.value}</div>
                    </div>
                  </a>
                ))}
              </div>

              {/* Working Hours */}
              <div className="bg-white border border-blue-200/70 rounded-3xl p-6 space-y-3 shadow-[0_8px_28px_rgba(24,83,207,0.06)]">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-4 h-4 text-[#1853CF]" />
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0B1420]">Studio Working Hours</span>
                </div>
                <div className="space-y-2.5">
                  {hours.map((h, i) => (
                    <div key={i} className="flex justify-between text-xs">
                      <span className="font-medium text-slate-600">{h.day}</span>
                      <span className="text-[#0B1420] font-semibold">{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Detailed Message Form */}
            <div className="lg:col-span-3">
              <div className="bg-white border border-blue-200/70 rounded-3xl p-7 sm:p-10 shadow-[0_20px_50px_rgba(24,83,207,0.09)]">
                <div className="mb-6">
                  <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#1853CF] block mb-1.5">
                    PROJECT INQUIRY FORM
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-semibold text-[#0B1420] tracking-[-0.02em]">
                    Send a Detailed Message
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1.5">
                    Our team will review your requirements and respond within 24 hours.
                  </p>
                </div>
                <ContactForm />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================================================================
          HQ LOCATION & INTERACTIVE GOOGLE MAP — Soft Ice-Blue Section
          ================================================================ */}
      <section className="bg-[#F8FAFF] py-16 sm:py-24 border-t border-blue-100/60">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 space-y-6">
          <div className="rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-8 shadow-[0_12px_36px_rgba(15,23,42,0.04)] flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0 text-[#1853CF]">
                <MapPin className="w-7 h-7" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#1853CF]">Studio Location</span>
                <h3 className="text-xl sm:text-2xl font-semibold text-[#0B1420] tracking-tight">HITEC City, Hyderabad</h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Telangana, India — 500081 (Available for in-person strategic briefings)</p>
              </div>
            </div>

            <a
              href="https://maps.google.com/?q=HITEC+City+Hyderabad"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#1853CF] text-white hover:bg-[#1447B3] text-xs font-bold uppercase tracking-wider rounded-full transition-all shadow-[0_6px_20px_rgba(24,83,207,0.28)]"
            >
              <span>Get Driving Directions</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Embedded Google Map */}
          <div className="rounded-3xl overflow-hidden border border-slate-200/80 shadow-[0_20px_50px_rgba(15,23,42,0.06)] h-80 sm:h-96 relative bg-slate-100">
            <iframe
              title="B Growth Solutions Studio Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.3079978648116!2d78.37877807516625!3d17.445209383452298!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93dc8c5d69df%3A0x19688beb557fa0ee!2sHITEC%20City%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

    </div>
  );
}


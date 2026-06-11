'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Check, MapPin } from 'lucide-react'
import Link from 'next/link'

const packages = [
  {
    id: 'bridal',
    name: 'Bridal Package',
    price: '$800',
    description: 'Complete bridal mehndi experience',
    features: [
      'Full body coverage (arms and legs)',
      'Elaborate intricate designs',
      'Pre-bridal consultation',
      'Up to 8 hours application',
      'Premium henna quality',
      'Touch-ups included',
      'Detailed design photography',
      'Fragrance application',
    ],
    highlight: true,
  },
  {
    id: 'engagement',
    name: 'Engagement Package',
    price: '$450',
    description: 'Perfect for your engagement celebration',
    features: [
      'Arms and partial legs coverage',
      'Custom engagement designs',
      'Design consultation',
      'Up to 5 hours application',
      'Premium henna quality',
      'One touch-up included',
      'Event-day styling tips',
    ],
  },
  {
    id: 'arabic',
    name: 'Arabic Package',
    price: '$500',
    description: 'Bold geometric Arabic style designs',
    features: [
      'Full arm and ankle designs',
      'Arabic geometric patterns',
      'Design customization',
      'Up to 4 hours application',
      'Premium henna quality',
      'Touch-up included',
      'Quick application available',
    ],
  },
  {
    id: 'festival',
    name: 'Festival Package',
    price: '$350',
    description: 'Vibrant designs for celebrations',
    features: [
      'Arms and hands coverage',
      'Festive traditional patterns',
      'Quick consultation',
      'Up to 3 hours application',
      'Standard henna quality',
      'Same-day availability',
      'Perfect for any occasion',
    ],
  },
  {
    id: 'group',
    name: 'Group Event Package',
    price: 'Custom',
    description: 'For multiple participants',
    features: [
      'Flexible design options',
      'Group rate discount (4+)',
      'Coordinated timing',
      'Up to 6 hours on-site',
      'Premium henna quality',
      'Team application service',
      'Flexible scheduling',
      'Volume pricing available',
    ],
    cta: 'Contact for Quote',
  },
]

const travelPolicy = [
  {
    distance: '0-10 KM',
    status: 'Free',
    icon: '✓',
  },
  {
    distance: '10-15 KM',
    status: 'Travel Charge',
    icon: '→',
  },
  {
    distance: 'Above 15 KM',
    status: 'Contact for Availability',
    icon: '?',
  },
]

export default function PricingPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-primary text-sm font-semibold tracking-wide mb-3">TRANSPARENT PRICING</p>
          <h1 className="text-5xl sm:text-6xl font-bold text-balance mb-6">Mehndi Packages</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Choose the perfect package for your celebration. All packages include professional consultation, premium henna, and expert application.
          </p>
        </div>
      </section>

      {/* Pricing Cards Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className={`relative rounded-2xl border transition-all duration-300 hover:shadow-lg ${
                  pkg.highlight
                    ? 'border-primary bg-card ring-2 ring-primary/20 lg:ring-primary lg:scale-105 lg:shadow-xl'
                    : 'border-border hover:border-primary/50 hover:-translate-y-1'
                } overflow-hidden flex flex-col`}
              >
                {pkg.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                    <span className="inline-block bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold shadow-lg">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="p-8 pb-6 flex-1 flex flex-col">
                  {pkg.highlight && <div className="h-4" />}

                  <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                  <p className="text-muted-foreground text-sm mb-6">{pkg.description}</p>

                  <div className="mb-8">
                    <span className="text-5xl font-bold">{pkg.price}</span>
                    {pkg.price !== 'Custom' && <p className="text-muted-foreground text-sm mt-1">per application</p>}
                  </div>

                  <Link
                    href="/booking"
                    className={`w-full py-3 rounded-lg font-semibold mb-8 transition-colors text-center ${
                      pkg.highlight
                        ? 'bg-primary hover:bg-primary/90 text-primary-foreground'
                        : 'border border-border hover:bg-muted text-foreground'
                    }`}
                  >
                    {pkg.cta || 'Book Now'}
                  </Link>

                  <div className="space-y-3">
                    {pkg.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <p className="text-sm leading-relaxed">{feature}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Travel Policy Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-border bg-card/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 mb-4">
              <MapPin className="w-6 h-6 text-primary" />
              <h2 className="text-4xl font-bold">Travel Policy</h2>
            </div>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We provide on-location mehndi application for your convenience. Travel charges apply based on distance from our studio.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            {travelPolicy.map((policy, idx) => (
              <div
                key={idx}
                className="p-8 rounded-xl border border-border text-center hover:border-primary/50 transition-all duration-300"
              >
                <div className="text-5xl font-bold text-primary mb-4">{policy.icon}</div>
                <h3 className="text-lg font-semibold mb-2">{policy.distance}</h3>
                <p className="text-muted-foreground">{policy.status}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 p-8 rounded-xl border border-primary/20 bg-primary/5">
            <h3 className="text-xl font-semibold mb-4">Additional Information</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">•</span>
                <span>Travel charges are calculated from our studio location to your venue</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">•</span>
                <span>For venues above 15 KM, availability depends on our schedule</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">•</span>
                <span>Contact us for custom quotes on long-distance bookings</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">•</span>
                <span>Group bookings may qualify for distance-based discounts</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">What's Included in Every Package</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              All our packages come with professional service and quality assurance
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Consultation',
                description: 'Personalized design discussion and customization',
              },
              {
                title: 'Premium Henna',
                description: 'Natural, high-quality henna for best results',
              },
              {
                title: 'Professional Application',
                description: 'Expert artists with years of experience',
              },
              {
                title: 'Design Customization',
                description: 'Tailored patterns to match your style',
              },
            ].map((item, idx) => (
              <div key={idx} className="p-6 rounded-lg border border-border hover:border-primary/50 transition-colors">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">✨</span>
                </div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-border bg-card/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Frequently Asked Questions</h2>
          <div className="space-y-8">
            {[
              {
                q: 'How long does mehndi last?',
                a: 'Quality mehndi typically lasts 7-14 days with proper care. Our premium henna ensures deep color and longer-lasting results.',
              },
              {
                q: 'Can I customize designs?',
                a: 'Absolutely! Custom designs are our specialty. We offer personalized consultations to create unique patterns matching your vision.',
              },
              {
                q: 'How far do you travel?',
                a: 'We travel within 15 KM for free or with a travel charge. For distances beyond 15 KM, contact us to discuss availability and rates.',
              },
              {
                q: 'What is your cancellation policy?',
                a: 'We offer free cancellations up to 7 days before your appointment. Rush cancellations may have fees. Contact us for details.',
              },
              {
                q: 'Can you accommodate same-day bookings?',
                a: 'Yes! We accommodate same-day bookings based on availability. Contact us directly for rush appointment rates.',
              },
              {
                q: 'Do you offer touch-ups?',
                a: 'Yes, touch-ups are included in most packages or available separately. Ask about our touch-up policy when booking.',
              },
            ].map((item, idx) => (
              <div key={idx} className="border-b border-border pb-8 last:border-b-0">
                <h3 className="font-semibold text-lg mb-3">{item.q}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-balance">Ready to Book Your Mehndi?</h2>
          <p className="text-lg text-muted-foreground mb-12">
            Let&apos;s create beautiful mehndi for your special occasion. Choose your package and get in touch today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/booking"
              className="px-8 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold transition-colors"
            >
              Book Now
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3 border border-border hover:bg-muted text-foreground rounded-lg font-semibold transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}


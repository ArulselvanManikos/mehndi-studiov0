import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-primary text-sm font-semibold tracking-wide mb-2">GET IN TOUCH</p>
          <h1 className="text-5xl font-bold text-balance mb-6">Contact Us</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Have questions or ready to book? We&apos;d love to hear from you. Reach out and let&apos;s create something beautiful together.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="md:col-span-1 space-y-6">
            {/* Phone */}
            <div className="bg-card rounded-lg border border-border p-6 hover:border-primary/50 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Phone</h3>
                  <p className="text-sm text-muted-foreground mb-2">Call us directly</p>
                  <a href="tel:+1234567890" className="text-primary font-semibold hover:underline">
                    +1 (234) 567-890
                  </a>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="bg-card rounded-lg border border-border p-6 hover:border-primary/50 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Email</h3>
                  <p className="text-sm text-muted-foreground mb-2">Send us a message</p>
                  <a href="mailto:hello@mehndistudio.com" className="text-primary font-semibold hover:underline">
                    hello@mehndistudio.com
                  </a>
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="bg-card rounded-lg border border-border p-6 hover:border-primary/50 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Visit Us</h3>
                  <p className="text-sm text-muted-foreground mb-2">Studio location</p>
                  <p className="text-primary font-semibold">123 Design Street, City, State</p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-card rounded-lg border border-border p-6 hover:border-primary/50 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-3">Hours</h3>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span>Monday - Friday</span>
                      <span className="text-muted-foreground">10 AM - 8 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday - Sunday</span>
                      <span className="text-muted-foreground">11 AM - 7 PM</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="md:col-span-2">
            <div className="bg-card rounded-lg border border-border p-8">
              <h2 className="text-2xl font-bold mb-8">Send us a Message</h2>
              <form className="space-y-6">
                {/* Name and Email */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Full Name</label>
                    <input
                      type="text"
                      placeholder="Your name"
                      className="w-full px-4 py-2 rounded-md bg-background border border-border focus:border-primary focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Email Address</label>
                    <input
                      type="email"
                      placeholder="your@email.com"
                      className="w-full px-4 py-2 rounded-md bg-background border border-border focus:border-primary focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Phone and Subject */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="+1 (234) 567-890"
                      className="w-full px-4 py-2 rounded-md bg-background border border-border focus:border-primary focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Subject</label>
                    <select className="w-full px-4 py-2 rounded-md bg-background border border-border focus:border-primary focus:outline-none transition-colors">
                      <option>Select a subject</option>
                      <option>Booking Inquiry</option>
                      <option>Custom Design Request</option>
                      <option>General Question</option>
                      <option>Business Inquiry</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Message</label>
                  <textarea
                    placeholder="Tell us more about your inquiry..."
                    rows={6}
                    className="w-full px-4 py-2 rounded-md bg-background border border-border focus:border-primary focus:outline-none transition-colors resize-none"
                  ></textarea>
                </div>

                {/* Checkbox */}
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="subscribe"
                    className="mt-1"
                  />
                  <label htmlFor="subscribe" className="text-sm text-muted-foreground">
                    I&apos;d like to receive updates about new designs, special offers, and booking news.
                  </label>
                </div>

                {/* Submit */}
                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground py-3 rounded-md font-semibold transition-colors"
                  >
                    Send Message
                  </button>
                  <button
                    type="reset"
                    className="flex-1 border border-border hover:bg-muted text-foreground py-3 rounded-md font-semibold transition-colors"
                  >
                    Clear
                  </button>
                </div>

                <p className="text-xs text-muted-foreground">
                  We&apos;ll get back to you as soon as possible, typically within 24 hours.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section Placeholder */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="h-96 bg-gradient-to-br from-muted to-muted/50 rounded-lg border border-border flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Location Map Coming Soon</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Book?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Skip the form and book directly for faster appointments.
          </p>
          <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-md font-semibold transition-colors">
            Go to Booking
          </button>
        </div>
      </section>

      <Footer />
    </main>
  )
}

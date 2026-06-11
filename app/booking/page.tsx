'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Calendar, Clock, MapPin, Phone, Mail, MessageCircle } from 'lucide-react'

const eventTypes = ['Bridal', 'Engagement', 'Arabic', 'Festival', 'Group Event']
const timeSlots = ['Morning (9 AM - 12 PM)', 'Afternoon (12 PM - 5 PM)', 'Night (5 PM - 9 PM)']

export default function BookingPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    whatsapp: '',
    email: '',
    eventType: '',
    bookingDate: '',
    timeSlot: '',
    address: '',
    notes: '',
  })

  const [selectedTimeSlot, setSelectedTimeSlot] = useState('')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Booking submitted:', formData)
    // Handle form submission
  }

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-primary text-sm font-semibold tracking-wide mb-3">RESERVE YOUR SPOT</p>
          <h1 className="text-5xl sm:text-6xl font-bold text-balance mb-6">Book Your Appointment</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Schedule your mehndi application appointment. Fill in your details below and choose your preferred date and time.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Booking Form */}
            <div className="lg:col-span-2">
              <div className="bg-card rounded-2xl border border-border p-8 sm:p-10">
                <h2 className="text-3xl font-bold mb-10">Booking Details</h2>
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Personal Information Section */}
                  <div>
                    <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                      <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                        1
                      </span>
                      Personal Information
                    </h3>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-semibold mb-2">Full Name *</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Your full name"
                          className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition-colors"
                          required
                        />
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold mb-2">Phone *</label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="+1 (234) 567-8900"
                            className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition-colors"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-semibold mb-2">WhatsApp</label>
                          <input
                            type="tel"
                            name="whatsapp"
                            value={formData.whatsapp}
                            onChange={handleInputChange}
                            placeholder="+1 (234) 567-8900"
                            className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition-colors"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold mb-2">Email *</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="your@email.com"
                          className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition-colors"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Appointment Details Section */}
                  <div className="border-t border-border pt-8">
                    <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                      <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                        2
                      </span>
                      Appointment Details
                    </h3>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-semibold mb-2">Event Type *</label>
                        <select
                          name="eventType"
                          value={formData.eventType}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition-colors"
                          required
                        >
                          <option value="">Select an event type</option>
                          {eventTypes.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold mb-2">Preferred Date *</label>
                          <input
                            type="date"
                            name="bookingDate"
                            value={formData.bookingDate}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition-colors"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold mb-3">Time Slot *</label>
                        <div className="grid sm:grid-cols-3 gap-3">
                          {timeSlots.map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => {
                                setSelectedTimeSlot(slot)
                                setFormData((prev) => ({ ...prev, timeSlot: slot }))
                              }}
                              className={`p-4 rounded-lg border-2 transition-all text-sm font-medium ${
                                selectedTimeSlot === slot
                                  ? 'border-primary bg-primary/10 text-primary'
                                  : 'border-border hover:border-primary/50 text-foreground'
                              }`}
                            >
                              <div className="font-semibold">{slot.split('(')[0].trim()}</div>
                              <div className="text-xs opacity-75">{slot.split('(')[1].replace(')', '')}</div>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Location Details Section */}
                  <div className="border-t border-border pt-8">
                    <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                      <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                        3
                      </span>
                      Location Details
                    </h3>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-semibold mb-2">Address *</label>
                        <textarea
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          placeholder="Enter your complete address"
                          rows={3}
                          className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition-colors resize-none"
                          required
                        />
                      </div>

                      <div className="p-4 rounded-lg border border-border bg-muted/30">
                        <div className="flex items-start gap-3">
                          <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <div className="text-sm">
                            <p className="font-semibold">Google Map Location</p>
                            <p className="text-muted-foreground">
                              You can share your location by pasting a Google Maps link, coordinates, or providing a landmark.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Additional Notes Section */}
                  <div className="border-t border-border pt-8">
                    <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                      <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                        4
                      </span>
                      Additional Information
                    </h3>

                    <div>
                      <label className="block text-sm font-semibold mb-2">Special Requests & Notes</label>
                      <textarea
                        name="notes"
                        value={formData.notes}
                        onChange={handleInputChange}
                        placeholder="Any design preferences, allergies, or special requests? Let us know here..."
                        rows={4}
                        className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition-colors resize-none"
                      />
                    </div>
                  </div>

                  {/* Submit Buttons */}
                  <div className="border-t border-border pt-8 flex flex-col sm:flex-row gap-4">
                    <button
                      type="submit"
                      className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground py-3 px-6 rounded-lg font-semibold transition-colors"
                    >
                      Confirm Booking
                    </button>
                    <button
                      type="reset"
                      className="flex-1 border border-border hover:bg-muted text-foreground py-3 px-6 rounded-lg font-semibold transition-colors"
                    >
                      Clear
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Sidebar Info */}
            <div className="space-y-6">
              {/* Booking Info Card */}
              <div className="bg-card rounded-2xl border border-border p-6 sticky top-24">
                <h3 className="font-bold text-lg mb-6">Booking Information</h3>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <Calendar className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold">Available Days</p>
                      <p className="text-sm text-muted-foreground">Monday - Sunday</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold">Operating Hours</p>
                      <p className="text-sm text-muted-foreground">9 AM - 9 PM</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold">Service Area</p>
                      <p className="text-sm text-muted-foreground">Up to 15 KM from studio</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold">Quick Support</p>
                      <p className="text-sm text-muted-foreground">+1 (234) 567-8900</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Card */}
              <div className="bg-card rounded-2xl border border-border p-6">
                <h3 className="font-bold text-lg mb-4">Get In Touch</h3>
                <p className="text-sm text-muted-foreground mb-5">
                  Have questions? Reach out to us for personalized assistance.
                </p>
                <div className="space-y-3">
                  <a href="tel:+12345678900" className="flex items-center gap-2 p-3 rounded-lg border border-border hover:bg-muted transition-colors">
                    <Phone className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium">Call Us</span>
                  </a>
                  <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 p-3 rounded-lg border border-border hover:bg-muted transition-colors">
                    <MessageCircle className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium">WhatsApp</span>
                  </a>
                  <a href="mailto:hello@mehndistudio.com" className="flex items-center gap-2 p-3 rounded-lg border border-border hover:bg-muted transition-colors">
                    <Mail className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium">Email Us</span>
                  </a>
                </div>
              </div>

              {/* Important Info */}
              <div className="bg-primary/10 rounded-2xl border border-primary/20 p-6">
                <h3 className="font-semibold mb-3 text-primary">Important Notes</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Confirmation sent via email</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Cancellations up to 48 hours</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Travel charges apply beyond 10 KM</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowRight, Phone } from 'lucide-react'

export default function Page() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col justify-center">
              <h1 className="text-6xl sm:text-7xl font-bold tracking-tight text-balance mb-8 leading-tight">
                Mehndi Artistry <span className="text-primary">Elevated</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-12 leading-relaxed max-w-lg">
                Experience timeless elegance through precision-crafted mehndi designs. From intimate gatherings to grand celebrations, we transform moments into memories.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link href="/booking">
                  <Button className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-base">
                    Book Appointment
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
                <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="w-full sm:w-auto border border-border hover:bg-muted px-8 py-6 text-base">
                    <Phone className="mr-2 w-4 h-4" />
                    WhatsApp
                  </Button>
                </a>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="relative h-96 sm:h-[500px] bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl border border-border overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-6xl">✨</span>
                  </div>
                  <p className="text-muted-foreground">Premium Design Showcase</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { number: '500+', label: 'Designs Created', description: 'Each one crafted with precision and artistry' },
              { number: '300+', label: 'Happy Clients', description: 'Trusted by brides and families' },
              { number: '10+', label: 'Years Experience', description: 'Perfecting our craft across celebrations' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl font-bold text-primary mb-2">{stat.number}</div>
                <h3 className="text-xl font-semibold mb-2">{stat.label}</h3>
                <p className="text-muted-foreground">{stat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 border-b border-border bg-card/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-primary text-sm font-semibold tracking-wide mb-3">WHAT WE OFFER</p>
            <h2 className="text-5xl font-bold text-balance">Mehndi Collections</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Bridal Mehndi',
                description: 'Intricate full-body designs for your special day, featuring traditional patterns personalized to your style.',
              },
              {
                title: 'Engagement Events',
                description: 'Elegant pre-wedding designs that blend contemporary aesthetics with cultural traditions.',
              },
              {
                title: 'Festival Designs',
                description: 'Vibrant festive patterns perfect for celebrations and special occasions year-round.',
              },
            ].map((service, index) => (
              <div
                key={index}
                className="p-8 rounded-xl border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
              >
                <div className="text-4xl mb-4">✨</div>
                <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Gallery */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-primary text-sm font-semibold tracking-wide mb-3">PORTFOLIO</p>
            <h2 className="text-5xl font-bold text-balance">Featured Designs</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="relative aspect-square bg-gradient-to-br from-primary/5 to-primary/10 rounded-xl border border-border overflow-hidden group cursor-pointer hover:border-primary/50 transition-all duration-300"
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <span className="text-6xl">💫</span>
                    <p className="text-muted-foreground mt-4">Design Collection {item}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/gallery">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-base">
                Explore Full Gallery
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 border-b border-border bg-card/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-primary text-sm font-semibold tracking-wide mb-3">TESTIMONIALS</p>
            <h2 className="text-5xl font-bold text-balance">What Our Clients Say</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: 'The mehndi design was absolutely stunning! Every detail was perfect for my wedding day.',
                author: 'Aisha',
                role: 'Bride',
              },
              {
                quote: 'Professional, talented, and so accommodating. Highly recommend for any celebration.',
                author: 'Fatima',
                role: 'Client',
              },
              {
                quote: 'The artistry and attention to detail exceeded all my expectations. Worth every moment!',
                author: 'Zahra',
                role: 'Bride',
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="p-8 rounded-xl border border-border bg-background hover:border-primary/50 transition-all duration-300"
              >
                <p className="text-lg mb-6 leading-relaxed">"{testimonial.quote}"</p>
                <div>
                  <p className="font-semibold">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Blog Posts */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-primary text-sm font-semibold tracking-wide mb-3">INSIGHTS</p>
            <h2 className="text-5xl font-bold text-balance">Latest Blog Posts</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              {
                title: 'Bridal Mehndi Trends for 2025',
                excerpt: 'Discover the latest patterns and styles trending in bridal mehndi this season.',
                date: 'Jan 15, 2025',
              },
              {
                title: 'How to Care for Your Mehndi',
                excerpt: 'Tips and tricks to make your mehndi last longer and stay vibrant.',
                date: 'Jan 10, 2025',
              },
              {
                title: 'Mehndi Design Inspiration Guide',
                excerpt: 'Choose the perfect design that complements your personal style and celebration.',
                date: 'Jan 5, 2025',
              },
            ].map((post, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="relative h-48 bg-gradient-to-br from-primary/5 to-primary/10 rounded-xl border border-border overflow-hidden mb-4 group-hover:border-primary/50 transition-all duration-300">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-5xl">📝</span>
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">{post.title}</h3>
                <p className="text-muted-foreground mb-4">{post.excerpt}</p>
                <p className="text-sm text-muted-foreground">{post.date}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/blog">
              <Button variant="outline" className="border border-border hover:bg-muted px-8 py-6 text-base">
                Read All Articles
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 border-b border-border bg-card/50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-8 text-balance">Ready to Create Your Perfect Mehndi Design?</h2>
          <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
            Let&apos;s bring your vision to life with our expert mehndi artistry. Book your appointment or reach out today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/booking">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-base">
                Book Now
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" className="border border-border hover:bg-muted px-8 py-6 text-base">
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

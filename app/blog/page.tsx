import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Calendar, User, ArrowRight } from 'lucide-react'

export default function BlogPage() {
  const posts = [
    {
      title: 'The Art of Bridal Mehndi: What to Expect',
      excerpt: 'Learn about the traditional mehndi application process and how to prepare for your bridal mehndi appointment.',
      author: 'Mehndi Studio',
      date: 'June 10, 2024',
      category: 'Bridal',
      readTime: '5 min read',
    },
    {
      title: 'Mehndi Aftercare: Making Your Design Last',
      excerpt: 'Discover expert tips and tricks to keep your mehndi vibrant and beautiful for up to 10 days.',
      author: 'Mehndi Studio',
      date: 'June 5, 2024',
      category: 'Care Tips',
      readTime: '4 min read',
    },
    {
      title: 'Traditional vs Contemporary Mehndi Designs',
      excerpt: 'Explore the differences between classic patterns and modern interpretations of this ancient art form.',
      author: 'Mehndi Studio',
      date: 'May 28, 2024',
      category: 'Design',
      readTime: '6 min read',
    },
    {
      title: 'Mehndi Color Psychology: What Your Design Says',
      excerpt: 'Did you know that different mehndi colors hold special significance? Discover the meaning behind each shade.',
      author: 'Mehndi Studio',
      date: 'May 20, 2024',
      category: 'Culture',
      readTime: '5 min read',
    },
    {
      title: 'Festival Mehndi: Celebrating with Style',
      excerpt: 'Celebrate festivals with stunning mehndi designs that complement your traditional attire perfectly.',
      author: 'Mehndi Studio',
      date: 'May 12, 2024',
      category: 'Festivals',
      readTime: '4 min read',
    },
    {
      title: 'Client Spotlight: Real Stories, Real Designs',
      excerpt: 'Read inspiring stories from our clients about their special moments adorned with our mehndi artistry.',
      author: 'Mehndi Studio',
      date: 'May 5, 2024',
      category: 'Stories',
      readTime: '7 min read',
    },
  ]

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-primary text-sm font-semibold tracking-wide mb-2">INSIGHTS & STORIES</p>
          <h1 className="text-5xl font-bold text-balance mb-6">Blog</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore mehndi artistry, design inspiration, care tips, and stories from our clients.
          </p>
        </div>
      </section>

      {/* Filter Tags */}
      <section className="px-4 sm:px-6 lg:px-8 mb-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-3 justify-center">
            {['All Posts', 'Bridal', 'Design', 'Care Tips', 'Festivals', 'Stories'].map((tag) => (
              <button
                key={tag}
                className="px-4 py-2 rounded-full border border-border hover:border-primary hover:text-primary transition-colors text-sm"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            {posts.map((post, index) => (
              <article key={index} className="group border-b border-border pb-8 hover:pb-8 cursor-pointer">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-muted text-primary text-xs font-semibold">
                      {post.category}
                    </span>
                    <span className="text-xs text-muted-foreground">{post.readTime}</span>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <User size={14} />
                      {post.author}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      {post.date}
                    </div>
                  </div>
                </div>

                <h2 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {post.title}
                </h2>

                <p className="text-muted-foreground mb-4">{post.excerpt}</p>

                <div className="flex items-center gap-2 text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-sm font-semibold">Read More</span>
                  <ArrowRight size={16} />
                </div>
              </article>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-12 flex justify-center gap-2">
            <button className="px-4 py-2 rounded-md border border-border hover:bg-muted transition-colors">
              Previous
            </button>
            <button className="px-4 py-2 rounded-md bg-primary text-primary-foreground">1</button>
            <button className="px-4 py-2 rounded-md border border-border hover:bg-muted transition-colors">
              2
            </button>
            <button className="px-4 py-2 rounded-md border border-border hover:bg-muted transition-colors">
              3
            </button>
            <button className="px-4 py-2 rounded-md border border-border hover:bg-muted transition-colors">
              Next
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-muted-foreground mb-8">
            Subscribe to our newsletter for design tips, inspiration, and exclusive offers.
          </p>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-md bg-background border border-border focus:border-primary focus:outline-none transition-colors"
            />
            <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-md font-semibold transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

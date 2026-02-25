import Link from "next/link";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  author: string;
  image: string;
  readTime: number;
}

const blogPosts: BlogPost[] = [
  {
    id: "ai-automation-benefits",
    title: "The Future of Business Automation: AI and Bots",
    excerpt: "Discover how AI-powered automation can streamline your workflows, reduce manual tasks, and improve operational efficiency. Learn about the key benefits, real-world applications, and implementation strategies for AI automation.",
    category: "AI & Automation",
    date: "2026-02-01",
    author: "Oracle Tech Team",
    image: "/placeholder-blog-1.png",
    readTime: 5,
  },
  {
    id: "security-systems-2026",
    title: "Modern Security Systems: Beyond CCTV",
    excerpt: "Explore integrated security solutions that combine CCTV, access control, and cyber monitoring into a unified platform. Discover the latest technologies and best practices for comprehensive security.",
    category: "Security",
    date: "2026-01-28",
    author: "Security Team",
    image: "/placeholder-blog-2.png",
    readTime: 7,
  },
  {
    id: "custom-software-solutions",
    title: "Custom Software Development for Your Business",
    excerpt: "Learn how tailored software solutions can address unique business challenges and drive growth. Explore the development process, technology options, and ROI considerations.",
    category: "Software",
    date: "2026-01-25",
    author: "Development Team",
    image: "/placeholder-blog-3.png",
    readTime: 6,
  },
  {
    id: "wholesale-electronics-guide",
    title: "Enterprise Electronics: Sourcing the Right Hardware",
    excerpt: "A comprehensive guide to sourcing enterprise-grade network equipment and electronic components. Learn about selection criteria, vendor evaluation, and best practices.",
    category: "Hardware",
    date: "2026-01-22",
    author: "Oracle Tech Team",
    image: "/placeholder-blog-4.png",
    readTime: 8,
  },
  {
    id: "smart-infrastructure",
    title: "Building Smart Infrastructure for Modern Enterprises",
    excerpt: "Understand how integrated technology solutions create efficient, scalable infrastructure.",
    category: "Infrastructure",
    date: "2026-01-20",
    author: "Infrastructure Team",
    image: "/placeholder-blog-5.png",
    readTime: 9,
  },
  {
    id: "retail-tech-solutions",
    title: "Technology Solutions for Retail Businesses",
    excerpt: "Discover how Oracle Tech helps retail businesses enhance customer experience with modern tech.",
    category: "Retail",
    date: "2026-01-18",
    author: "Retail Solutions Team",
    image: "/placeholder-blog-6.png",
    readTime: 6,
  },
];

export const metadata = {
  title: "Blog | Oracle Tech",
  description: "Read the latest insights on technology solutions, AI automation, security systems, and more.",
};

export default function BlogPage() {
  const categories = ["All", ...Array.from(new Set(blogPosts.map(post => post.category)))];

  return (
    <div className="space-y-16 pb-16 pt-6">
      {/* Header Section */}
      <section className="space-y-6">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl">
            Blog & Insights
          </h1>
          <p className="mt-4 text-lg text-zinc-400">
            Stay updated with the latest in technology solutions, AI automation, security systems, and enterprise software.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="space-y-6">
        <h2 className="text-lg font-semibold text-zinc-50">Categories</h2>
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              className="rounded-full border border-zinc-700 bg-zinc-900/40 px-4 py-2 text-sm font-medium text-zinc-300 transition-all hover:border-red-500/40 hover:bg-zinc-900/60 hover:text-red-300"
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Featured Post */}
      {blogPosts.length > 0 && (
        <section className="space-y-6">
          <h2 className="text-lg font-semibold text-zinc-50">Featured</h2>
          <div className="group rounded-2xl border border-zinc-800 bg-zinc-900/40 overflow-hidden transition-all duration-300 hover:border-red-500/40 hover:bg-zinc-900/60">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="relative h-64 md:h-96 overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-red-900/20 to-zinc-900/40 flex items-center justify-center">
                  <span className="text-zinc-600 text-sm">Featured Image</span>
                </div>
              </div>
              <div className="p-6 md:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-widest text-red-400 bg-red-500/20 rounded-full">
                      {blogPosts[0].category}
                    </span>
                    <span className="text-xs text-zinc-400">{blogPosts[0].readTime} min read</span>
                  </div>
                  <h3 className="mt-4 text-2xl font-semibold text-zinc-50 group-hover:text-red-400 transition-colors">
                    {blogPosts[0].title}
                  </h3>
                  <p className="mt-3 text-zinc-300">
                    {blogPosts[0].excerpt}
                  </p>
                </div>
                <div className="mt-6 flex flex-col gap-3">
                  <div className="flex items-center justify-between text-xs text-zinc-400">
                    <span>By {blogPosts[0].author}</span>
                    <span>{new Date(blogPosts[0].date).toLocaleDateString()}</span>
                  </div>
                  <Link
                    href={`/blog/${blogPosts[0].id}`}
                    className="inline-flex items-center gap-2 text-red-400 hover:text-red-300 font-medium"
                  >
                    Read More
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Blog Grid */}
      <section className="space-y-6">
        <h2 className="text-lg font-semibold text-zinc-50">Latest Posts</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.slice(1).map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.id}`}
              className="group rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 transition-all duration-300 hover:border-red-500/40 hover:bg-zinc-900/60 hover:shadow-[0_0_20px_rgba(220,38,38,0.15)]"
            >
              <div className="relative h-40 mb-4 rounded-lg overflow-hidden bg-gradient-to-br from-red-900/20 to-zinc-900/40 flex items-center justify-center">
                <span className="text-zinc-600 text-sm">Article Image</span>
              </div>
              
              <div className="flex items-center gap-2 mb-3">
                <span className="inline-block px-2 py-1 text-xs font-semibold uppercase tracking-widest text-red-400 bg-red-500/20 rounded">
                  {post.category}
                </span>
                <span className="text-xs text-zinc-400">{post.readTime} min</span>
              </div>

              <h3 className="text-lg font-semibold text-zinc-50 group-hover:text-red-400 transition-colors line-clamp-2">
                {post.title}
              </h3>

              <p className="mt-2 text-sm text-zinc-300 line-clamp-2">
                {post.excerpt}
              </p>

              <div className="mt-4 flex items-center justify-between text-xs text-zinc-400 pt-4 border-t border-zinc-700">
                <span>{new Date(post.date).toLocaleDateString()}</span>
                <span className="text-red-400 group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="rounded-3xl border border-zinc-800 bg-zinc-900/40 p-8 text-center">
        <h2 className="text-2xl font-semibold text-zinc-50">
          Stay Updated
        </h2>
        <p className="mt-3 text-zinc-300">
          Subscribe to our newsletter to get the latest insights delivered to your inbox.
        </p>
        <div className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-4 py-2.5 rounded-lg bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 transition"
          />
          <button className="px-6 py-2.5 rounded-lg bg-red-600 text-white font-medium hover:bg-red-500 transition">
            Subscribe
          </button>
        </div>
      </section>
    </div>
  );
}
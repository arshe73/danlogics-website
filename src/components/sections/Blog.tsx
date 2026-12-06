import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const blogPosts = [
  {
    title: "Neural Networks in Predictive Operational Maintenance",
    date: "March 02, 2026",
    category: "AI Engineering",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Scalable Distributed Systems: Beyond the Standard Cloud",
    date: "Feb 18, 2026",
    category: "Infrastructure",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Strategic Hardware-Software Integration at Global Scale",
    date: "Jan 24, 2026",
    category: "Hardware",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800",
  }
];

export function Blog() {
  return (
    <section id="blog" className="py-10 sm:py-16 md:py-24 px-4 sm:px-6 relative overflow-hidden bg-background transition-colors duration-500">
      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-5 sm:mb-8 md:mb-10 gap-4 sm:gap-6 md:gap-8">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 text-primary mb-3 sm:mb-4"
            >
              <div className="w-12 h-[1px] bg-primary" />
              <span className="text-xs font-bold uppercase tracking-[0.3em]">Thought Leadership</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xl sm:text-2xl md:text-5xl font-black tracking-tighter text-foreground leading-[1.05] uppercase transition-colors duration-500"
            >
              Latest Insights{' '}
              <span className="text-foreground/60 dark:text-foreground/60 transition-colors duration-500">from our engineers.</span>
            </motion.h2>
            <p className="text-muted-foreground text-xs sm:text-base md:text-lg mt-2 sm:mt-6 transition-colors duration-500 hidden sm:block">
              Explore our perspectives on artificial intelligence, digital transformation, and modern engineering practices.
              Our insights cover emerging technologies and industry trends shaping the future of digital innovation.
            </p>
          </div>
        </div>

        {/* Mobile: horizontal scroll right-to-left */}
        <div className="sm:hidden flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide -mx-4 px-4 pb-2">
          {blogPosts.map((post) => (
            <div
              key={post.title + '-mobile'}
              className="group glass-premium rounded-2xl overflow-hidden flex-shrink-0 w-[78vw] snap-start flex flex-col"
            >
              <div className="aspect-[16/10] overflow-hidden relative">
                <img
                  loading="lazy"
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full glass-premium text-xs font-bold uppercase tracking-widest text-primary">
                  {post.category}
                </div>
              </div>
              <div className="p-4 flex flex-col flex-1">
                <p className="text-muted-foreground font-medium text-xs mb-2">{post.date}</p>
                <h3 className="text-sm font-bold text-foreground mb-3 leading-snug group-hover:text-primary transition-colors flex-1">
                  {post.title}
                </h3>
                <a href="#" className="text-primary font-bold text-xs uppercase tracking-widest flex items-center gap-2 group/link">
                  Read Article
                  <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop: 3-column grid */}
        <div className="hidden sm:grid sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {blogPosts.map((post, index) => (
            <motion.div
              key={post.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group glass-premium rounded-[2.5rem] overflow-hidden hover:scale-[1.02] transition-all duration-500 flex flex-col"
            >
              <div className="aspect-[16/10] overflow-hidden relative">
                <img
                  loading="lazy"
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-6 left-6 px-3 py-1 rounded-full glass-premium text-xs font-bold uppercase tracking-widest text-primary">
                  {post.category}
                </div>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <p className="text-muted-foreground font-medium text-xs mb-4">
                  {post.date}
                </p>
                <h3 className="text-xl font-bold text-foreground mb-4 leading-snug group-hover:text-primary transition-colors flex-1">
                  {post.title}
                </h3>
                <a
                  href="#"
                  className="text-primary font-bold text-xs uppercase tracking-widest flex items-center gap-2 group/link"
                >
                  Read Article
                  <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

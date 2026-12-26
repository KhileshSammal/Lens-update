import { memo } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Globe } from "lucide-react";
import { CONTACT_SOCIALS } from "../constants";
import { NewsletterForm } from "./NewsletterForm";
import { AppView } from "../utils/routerSeo";

interface ContactSectionProps {
  /** Optional SPA router handler for in-page anchor and sub-view links */
  onNavigate?: (view: AppView, targetHash?: string) => void;
}

/**
 * ContactSection Component:
 * Displays social channel cards (Instagram & YouTube), direct collaboration email,
 * site navigation summary columns, and the footer newsletter signup form.
 */
export const ContactSection = memo(({ onNavigate }: ContactSectionProps) => (
  <section id="contact" className="bg-bg py-12 md:py-32 border-t border-border-main">
    <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
      {/* Top Row: Editorial Intro & Collaboration Card (left) + Social Channel Cards (right) */}
      <div className="grid lg:grid-cols-12 gap-10 md:gap-16 items-start">
        <motion.div 
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex flex-col justify-between"
        >
          <div>
            <span className="text-accent uppercase tracking-widest text-[10px] font-bold mb-4 block font-ui">Let's Connect</span>
            <h2 id="contact-heading" className="text-4xl md:text-7xl font-serif leading-[1.1] mb-5 md:mb-8">Follow the <br /><span className="italic text-text-dim">Expeditions.</span></h2>
            <p className="text-text-dim text-base md:text-lg font-serif italic max-w-sm mb-6">Every photo is a true memory from the open road.</p>
          </div>

          <div className="mt-4 p-5 rounded-xl border border-border-main bg-card-bg max-w-md">
            <div className="mb-2">
              <span className="text-xs uppercase font-ui font-semibold tracking-wider text-accent">Field Expedition Dispatches</span>
            </div>
            <p className="text-xs text-text-dim font-sans leading-relaxed mb-3">
              Fresh road clips, candid travel photography, 4K trip films, and honest mountain walks across India and Asia.
            </p>
            <a 
              href="mailto:khileshsammal.business@gmail.com" 
              title="Email Khilesh Sammal for travel collaborations and photography licensing"
              className="text-[11px] font-ui font-bold uppercase tracking-wider text-accent hover:underline inline-flex items-center gap-1.5"
            >
              Collaborations &amp; Licensing Inquiries <ArrowUpRight size={13} />
            </a>
          </div>
        </motion.div>

        {/* External Social Channel Preview Cards (Instagram & YouTube) */}
        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
          {CONTACT_SOCIALS.map((social, idx) => (
            <motion.a 
              key={social.name}
              href={social.href} 
              target="_blank" 
              rel="noopener noreferrer"
              title={`${social.cta} — ${social.handle} on ${social.name}`}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="bg-card-bg border border-border-main p-6 sm:p-7 flex flex-col justify-between group rounded hover:border-accent hover:shadow-xl hover:shadow-black/5 transition-all duration-500 overflow-hidden relative"
            >
              <div>
                {/* Header Row: Icon, Channel Badge, and Arrow */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-lg bg-accent/10 border border-accent/25 flex items-center justify-center text-accent group-hover:scale-105 transition-transform duration-300">
                      <social.icon size={22} className="text-accent" />
                    </div>
                    <div>
                      <span className="font-ui text-[9px] uppercase tracking-widest text-text-dim block font-bold">{social.name}</span>
                      <span className="text-[10px] font-mono font-bold text-accent">{social.badge}</span>
                    </div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-border-main/40 flex items-center justify-center text-text-dim group-hover:text-accent group-hover:bg-accent/10 transition-all duration-300">
                    <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>

                {/* Photography / Video Visual Preview */}
                <div className="relative h-36 rounded overflow-hidden mb-5 border border-border-main/60 bg-black/40">
                  <img 
                    src={social.previewImg} 
                    width={800}
                    height={450}
                    alt={`${social.name} visual preview`}
                    title={`${social.name} (${social.handle}) — Lens & Latitude Expedition Dispatches`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white">
                    <span className="text-[10px] font-ui uppercase tracking-wider font-semibold bg-black/60 backdrop-blur-md px-2 py-0.5 rounded border border-white/10">
                      {social.subtitle}
                    </span>
                  </div>
                </div>

                {/* Channel Title & Handle */}
                <h3 id={`social-heading-${social.name.toLowerCase()}`} className="font-serif text-xl sm:text-2xl font-bold group-hover:text-accent transition-colors leading-tight mb-2">
                  {social.handle}
                </h3>
                
                {/* Channel Description */}
                <p className="text-text-dim text-xs font-sans leading-relaxed mb-4">
                  {social.description}
                </p>

                {/* Topic Hashtags / Badges */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {social.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-mono text-text-dim bg-border-main/30 px-2 py-0.5 rounded border border-border-main/50">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button & Bottom Progress Accent */}
              <div>
                <div className="pt-3 border-t border-border-main/50 flex items-center justify-between text-xs font-ui uppercase tracking-wider font-bold text-accent transition-colors">
                  <span>{social.cta}</span>
                  <ArrowUpRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
                <div className="h-[2px] w-0 group-hover:w-full bg-accent mt-3 transition-all duration-500" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>

      {/* Three-Column Summary Strip: Brand Summary, Quick Explore Links, Newsletter Signup */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="mt-16 md:mt-24 pt-12 border-t border-border-main/50 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16"
      >
        {/* Column 1: About Lens & Latitude */}
        <div className="space-y-4">
          <h3 className="text-accent uppercase tracking-widest text-[10px] md:text-xs font-bold font-ui">About Lens &amp; Latitude</h3>
          <p className="text-text-dim text-sm font-serif leading-relaxed">
            Real trips, fair budgets, and honest photo stories from places I have walked myself. One road and one frame at a time.
          </p>
        </div>

        {/* Column 2: Explore Links (real hrefs for crawlers, smooth SPA scrolling on click) */}
        <div className="space-y-4">
          <h3 className="text-accent uppercase tracking-widest text-[10px] md:text-xs font-bold font-ui">Explore</h3>
          <ul className="space-y-0.5 md:space-y-2.5 text-sm">
            <li>
              <a 
                href="/destinations" 
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate("home", "#directory");
                  }
                }}
                title="Browse India & Southeast Asia Expedition Destinations"
                className="min-h-[40px] md:min-h-0 inline-flex items-center text-text-dim hover:text-accent font-sans transition-colors cursor-pointer"
              >
                Expedition Destinations
              </a>
            </li>
            <li>
              <a 
                href="/blog" 
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate("blog-archive");
                  }
                }}
                title="Read Travel Journal Stories & Slow-Travel Guides"
                className="min-h-[40px] md:min-h-0 inline-flex items-center text-text-dim hover:text-accent font-sans transition-colors cursor-pointer"
              >
                Travel Journal &amp; Guides
              </a>
            </li>
            <li>
              <a 
                href="/portfolio" 
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate("home", "#gallery");
                  }
                }}
                title="Explore Documentary Travel Photography Portfolio"
                className="min-h-[40px] md:min-h-0 inline-flex items-center text-text-dim hover:text-accent font-sans transition-colors cursor-pointer"
              >
                Travel Photography Portfolio
              </a>
            </li>
            <li>
              <a 
                href="/bio" 
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate("home", "#about");
                  }
                }}
                title="Read About Travel Photographer Khilesh Sammal"
                className="min-h-[40px] md:min-h-0 inline-flex items-center text-text-dim hover:text-accent font-sans transition-colors cursor-pointer"
              >
                About Khilesh Sammal
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: Newsletter Subscription */}
        <div className="space-y-4">
          <h3 className="text-accent uppercase tracking-widest text-[10px] md:text-xs font-bold font-ui">Join the Journey</h3>
          <p className="text-text-dim text-sm font-serif leading-relaxed">
            Get fresh travel stories, clear route guides, and new travel photography in your inbox.
          </p>
          <NewsletterForm />
        </div>
      </motion.div>

      {/* Bottom Contact Actions Bar */}
      <div className="mt-12 md:mt-16 pt-8 border-t border-border-main flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6">
        <div className="text-[10px] md:text-sm uppercase tracking-[0.2em] md:tracking-[0.4em] text-accent font-bold font-ui flex items-center gap-3">
          <Globe size={20} /> <span>Lens &amp; Latitude — <time dateTime="2026">2026</time></span>
        </div>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-1 md:gap-8">
          <a href="mailto:khileshsammal.business@gmail.com" title="Send email inquiry to Khilesh Sammal" className="min-h-[44px] md:min-h-0 inline-flex items-center text-[10px] uppercase tracking-widest font-bold font-ui hover:text-accent transition-colors text-text-main">
            Email Khilesh Sammal
          </a>
          <a href="mailto:khileshsammal.business@gmail.com" title="Inquire about brand collaborations and photo licensing" className="min-h-[44px] md:min-h-0 inline-flex items-center text-[10px] uppercase tracking-widest font-bold font-ui hover:text-accent transition-colors text-text-main">
            Brand Collaborations &amp; Licensing
          </a>
        </div>
      </div>
    </div>
  </section>
));

ContactSection.displayName = "ContactSection";

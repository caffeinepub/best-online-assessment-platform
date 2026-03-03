import {
  ArrowRight,
  BarChart2,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  ExternalLink,
  Eye,
  GraduationCap,
  Layers,
  Link2,
  Menu,
  Monitor,
  Scale,
  Target,
  TrendingUp,
  Users,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

/* ─── Types ─────────────────────────────────────────────── */
interface FeatureCard {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

interface UseCase {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  gradient: string;
}

/* ─── Data ───────────────────────────────────────────────── */
const features: FeatureCard[] = [
  {
    icon: Scale,
    title: "Accuracy & Fairness",
    description:
      "Standardized tests ensure that every candidate is evaluated fairly using the same criteria. This reduces hiring bias and improves overall recruitment quality.",
  },
  {
    icon: Eye,
    title: "AI-Powered Proctoring",
    description:
      "AI-powered proctoring features help maintain exam integrity, especially during remote hiring.",
  },
  {
    icon: ClipboardList,
    title: "Customizable Tests",
    description:
      "Create tailored assessments including technical tests, aptitude assessments, coding challenges, and psychometric evaluations.",
  },
  {
    icon: BarChart2,
    title: "Detailed Analytics",
    description:
      "Real-time analytics and detailed performance reports to identify top-performing candidates.",
  },
  {
    icon: Link2,
    title: "HR System Integration",
    description:
      "Seamless integration with existing HR systems for a streamlined recruitment workflow.",
  },
  {
    icon: Monitor,
    title: "Multi-Device Accessibility",
    description: "Access assessments from any device, anywhere, at any time.",
  },
];

const useCases: UseCase[] = [
  {
    icon: GraduationCap,
    title: "Campus Hiring",
    description:
      "Efficiently evaluate hundreds of fresh graduates simultaneously with standardized aptitude and technical tests.",
    gradient: "from-blue-600 to-indigo-700",
  },
  {
    icon: Users,
    title: "Lateral Recruitment",
    description:
      "Assess experienced professionals with role-specific skill evaluations and psychometric profiling.",
    gradient: "from-indigo-600 to-violet-700",
  },
  {
    icon: Layers,
    title: "Bulk Hiring Drives",
    description:
      "Scale your hiring with automated scoring, shortlisting, and ranked candidate pipelines for large-volume roles.",
    gradient: "from-violet-600 to-purple-700",
  },
];

const benefits = [
  "Reduce time-to-hire by up to 60%",
  "Eliminate unconscious bias in screening",
  "Improve quality-of-hire metrics",
  "Cut recruitment cost by 40%",
];

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Features", href: "#features" },
  { label: "Use Cases", href: "#use-cases" },
  { label: "Benefits", href: "#benefits" },
  { label: "Company", href: "#company" },
];

/* ─── Scroll helper ──────────────────────────────────────── */
function scrollTo(id: string) {
  document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
}

/* ─── Scroll Animation Hook ─────────────────────────────── */
function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return { ref, isInView };
}

/* ─── Animated Section Wrapper ──────────────────────────── */
function RevealSection({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, isInView } = useScrollReveal();
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── Navbar ─────────────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "navbar-scrolled" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <a
          href="#hero"
          className={`font-display font-bold text-lg leading-tight transition-colors ${
            scrolled ? "text-foreground" : "text-white"
          }`}
          data-ocid="nav.link"
        >
          <span className="hidden sm:inline">Best Online Assessment</span>
          <span className="sm:hidden">BOA Platform</span>
          <span
            className={`ml-1 text-sm font-normal ${scrolled ? "text-muted-foreground" : "text-blue-200"}`}
          >
            Platform
          </span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  scrolled
                    ? "text-foreground/80 hover:text-foreground hover:bg-muted"
                    : "text-white/85 hover:text-white hover:bg-white/10"
                }`}
                data-ocid="nav.link"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={() => scrollTo("#hero")}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold bg-brand-blue text-white hover:bg-brand-indigo transition-colors shadow-blue-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            data-ocid="nav.primary_button"
          >
            Get Started
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className={`md:hidden p-2 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
            scrolled
              ? "text-foreground hover:bg-muted"
              : "text-white hover:bg-white/10"
          }`}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          data-ocid="nav.toggle"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-white/95 backdrop-blur-xl border-b border-border shadow-lg"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-3 rounded-lg text-sm font-medium text-foreground hover:bg-muted transition-colors"
                  data-ocid="nav.link"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  scrollTo("#hero");
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold bg-brand-blue text-white hover:bg-brand-indigo transition-colors"
                data-ocid="nav.primary_button"
              >
                Get Started
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ─── Hero Section ───────────────────────────────────────── */
function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden hero-gradient"
    >
      {/* Dot grid overlay */}
      <div className="absolute inset-0 dot-pattern opacity-40" />

      {/* Geometric accent circles */}
      <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-white/5 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full bg-blue-400/10 blur-3xl" />
      <div className="absolute top-1/3 left-1/4 w-64 h-64 rounded-full bg-indigo-300/5 blur-2xl" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-24">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/90 text-sm font-medium mb-8 backdrop-blur-sm"
        >
          <Zap className="w-3.5 h-3.5 text-yellow-300" />
          AI-Powered Recruitment Intelligence
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-6"
        >
          Best Online
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-cyan-200 to-blue-100">
            Assessment Platform
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="text-xl sm:text-2xl font-semibold text-blue-100 mb-5"
        >
          Hire the Right Talent, Faster and Smarter
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="text-base sm:text-lg text-white/75 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          In today's competitive hiring market, choosing the best online
          assessment platform is essential for organizations that want to hire
          the right talent quickly and efficiently.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={() => scrollTo("#features")}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-brand-indigo font-bold text-base shadow-navy-lg hover:bg-blue-50 transition-all duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white glow-blue"
            data-ocid="hero.primary_button"
          >
            Get Started
            <ArrowRight className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollTo("#about")}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 border-white/30 text-white font-semibold text-base hover:border-white/60 hover:bg-white/10 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            data-ocid="hero.secondary_button"
          >
            Learn More
          </button>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-16 pt-8 border-t border-white/15 grid grid-cols-3 gap-8 max-w-lg mx-auto"
        >
          {[
            { value: "10,000+", label: "Assessments" },
            { value: "98%", label: "Accuracy Rate" },
            { value: "3× Faster", label: "Hiring Speed" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-sm text-white/60 mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-background wave-divider" />
    </section>
  );
}

/* ─── About Section ──────────────────────────────────────── */
function AboutSection() {
  const { ref, isInView } = useScrollReveal();
  return (
    <section id="about" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text side */}
          <RevealSection>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-light text-brand-blue text-xs font-semibold uppercase tracking-widest mb-6">
              Why It Matters
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground leading-tight mb-6">
              Why Online Assessment
              <span className="block gradient-text">Platforms Matter</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-5 text-base">
              Traditional hiring methods often rely only on resumes and
              interviews, which may not accurately reflect a candidate's true
              skills. An online assessment platform solves this problem by
              providing structured, skill-based evaluations.
            </p>
            <p className="text-muted-foreground leading-relaxed text-base">
              A modern online assessment platform allows companies to conduct
              technical tests, aptitude assessments, coding challenges, and
              psychometric evaluations in a secure digital environment. With
              automated scoring and real-time analytics, recruiters can easily
              identify top-performing candidates without spending hours on
              manual screening.
            </p>
          </RevealSection>

          {/* Visual side */}
          <RevealSection delay={0.15}>
            <div ref={ref} className="relative">
              {/* Main card */}
              <div className="rounded-2xl bg-gradient-to-br from-brand-navy to-brand-indigo p-8 shadow-navy-lg text-white">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                    <Target className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">
                      Assessment Score
                    </div>
                    <div className="text-xs text-white/60">Candidate #1042</div>
                  </div>
                  <div className="ml-auto text-2xl font-bold">94%</div>
                </div>
                <div className="space-y-3">
                  {[
                    { skill: "Technical Skills", score: 92 },
                    { skill: "Problem Solving", score: 96 },
                    { skill: "Communication", score: 88 },
                    { skill: "Aptitude", score: 94 },
                  ].map((item) => (
                    <div key={item.skill}>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="text-white/80">{item.skill}</span>
                        <span className="font-semibold">{item.score}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/15 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={
                            isInView
                              ? { width: `${item.score}%` }
                              : { width: 0 }
                          }
                          transition={{
                            duration: 1,
                            delay: 0.2,
                            ease: "easeOut",
                          }}
                          className="h-full rounded-full bg-gradient-to-r from-blue-300 to-cyan-300"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating stat badge */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-4 shadow-card border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-foreground">
                      3× Faster
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Hiring Speed
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative blur */}
              <div className="absolute -top-8 -left-8 w-32 h-32 rounded-full bg-brand-blue/15 blur-2xl -z-10" />
            </div>
          </RevealSection>
        </div>
      </div>
    </section>
  );
}

/* ─── Features Section ───────────────────────────────────── */
function FeaturesSection() {
  return (
    <section id="features" className="py-24 section-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-light text-brand-blue text-xs font-semibold uppercase tracking-widest mb-6">
            Platform Capabilities
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Key Features
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-base leading-relaxed">
            Everything you need to build a world-class hiring pipeline — in one
            powerful, intuitive platform.
          </p>
        </RevealSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <RevealSection key={feature.title} delay={index * 0.08}>
                <article
                  className="feature-card group bg-white rounded-2xl p-7 shadow-card border border-border/50 h-full"
                  data-ocid={`features.card.${index + 1}`}
                >
                  {/* Icon circle */}
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-blue/10 to-brand-indigo/10 flex items-center justify-center mb-5 group-hover:from-brand-blue/20 group-hover:to-brand-indigo/20 transition-colors">
                    <Icon className="w-6 h-6 text-brand-blue" />
                  </div>
                  <h3 className="font-semibold text-foreground text-lg mb-3 leading-tight">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </article>
              </RevealSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── Use Cases Section ──────────────────────────────────── */
function UseCasesSection() {
  return (
    <section id="use-cases" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-light text-brand-blue text-xs font-semibold uppercase tracking-widest mb-6">
            Use Cases
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Perfect For Every Hiring Need
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-base">
            Whether you're scaling a campus program or running precision lateral
            searches, the platform adapts to your workflow.
          </p>
        </RevealSection>

        <div className="grid sm:grid-cols-3 gap-8">
          {useCases.map((useCase, index) => {
            const Icon = useCase.icon;
            return (
              <RevealSection key={useCase.title} delay={index * 0.12}>
                <article
                  className={`usecase-card rounded-2xl bg-gradient-to-br ${useCase.gradient} p-8 text-white shadow-navy-lg cursor-default`}
                  data-ocid={`usecases.card.${index + 1}`}
                >
                  <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-display font-bold text-xl mb-3">
                    {useCase.title}
                  </h3>
                  <p className="text-white/80 text-sm leading-relaxed">
                    {useCase.description}
                  </p>
                  <div className="mt-6 flex items-center gap-2 text-white/70 text-xs font-medium">
                    <span>Learn how →</span>
                  </div>
                </article>
              </RevealSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── Benefits Section ───────────────────────────────────── */
function BenefitsSection() {
  return (
    <section id="benefits" className="py-24 overflow-hidden relative">
      {/* Background */}
      <div className="absolute inset-0 hero-gradient opacity-95" />
      <div className="absolute inset-0 dot-pattern opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: benefits list */}
          <RevealSection>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-white/90 text-xs font-semibold uppercase tracking-widest mb-6 border border-white/20">
              The Impact
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-6">
              Build Stronger Teams
            </h2>
            <p className="text-white/75 leading-relaxed mb-8 text-base">
              Whether for campus hiring, lateral recruitment, or bulk hiring
              drives, an online assessment platform helps organizations make
              smarter hiring decisions. By focusing on real skills rather than
              just qualifications, companies can build stronger, high-performing
              teams for long-term success.
            </p>
            <ul className="space-y-4">
              {benefits.map((benefit, i) => (
                <RevealSection key={benefit} delay={i * 0.1}>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-cyan-300 flex-shrink-0" />
                    <span className="text-white/90 font-medium">{benefit}</span>
                  </li>
                </RevealSection>
              ))}
            </ul>
          </RevealSection>

          {/* Right: visual card stack */}
          <RevealSection delay={0.2}>
            <div className="relative h-80 sm:h-96">
              {/* Back card */}
              <div className="absolute top-8 right-4 left-4 sm:left-auto sm:w-72 bg-white/10 border border-white/20 rounded-2xl p-6 backdrop-blur-sm">
                <div className="text-sm text-white/60 mb-2">
                  Avg. Hire Quality
                </div>
                <div className="text-3xl font-bold text-white">+47%</div>
                <div className="mt-3 h-1.5 rounded-full bg-white/10">
                  <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-cyan-300 to-blue-300" />
                </div>
              </div>

              {/* Front card */}
              <div className="absolute bottom-0 left-0 right-4 sm:right-auto sm:w-80 bg-white rounded-2xl p-6 shadow-navy-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-full bg-brand-light flex items-center justify-center">
                    <BarChart2 className="w-4 h-4 text-brand-blue" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">
                      Hiring Metrics
                    </div>
                    <div className="text-xs text-muted-foreground">Q4 2025</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: "Screened", value: "1,240" },
                    { label: "Shortlisted", value: "186" },
                    { label: "Hired", value: "42" },
                    { label: "Time Saved", value: "340h" },
                  ].map((m) => (
                    <div key={m.label} className="bg-muted rounded-xl p-3">
                      <div className="text-lg font-bold text-foreground">
                        {m.value}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </div>
    </section>
  );
}

/* ─── Company / Powered By Section ──────────────────────── */
function CompanySection() {
  return (
    <section id="company" className="py-24 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <RevealSection>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-light text-brand-blue text-xs font-semibold uppercase tracking-widest mb-8">
            Behind the Platform
          </div>

          <div className="mb-4">
            <span className="text-lg text-muted-foreground font-medium">
              Powered by
            </span>
          </div>

          <a
            href="https://myanatomy.ai/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 group mb-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg"
            data-ocid="company.link"
          >
            <span className="font-display text-4xl sm:text-5xl font-bold gradient-text group-hover:opacity-90 transition-opacity">
              MyAnatomy
            </span>
            <ExternalLink className="w-6 h-6 text-brand-blue opacity-60 group-hover:opacity-100 transition-opacity mt-1" />
          </a>

          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-12">
            MyAnatomy is committed to transforming the way organizations assess
            and hire talent through innovative technology solutions.
          </p>

          {/* Feature highlights */}
          <div className="grid sm:grid-cols-3 gap-6 text-left">
            {[
              {
                icon: Zap,
                title: "Innovation First",
                desc: "Cutting-edge AI and ML models powering every assessment.",
              },
              {
                icon: Target,
                title: "Precision Hiring",
                desc: "Data-driven decisions that align talent to role requirements.",
              },
              {
                icon: TrendingUp,
                title: "Continuous Growth",
                desc: "Regular platform updates and new assessment modules.",
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <RevealSection key={item.title} delay={i * 0.1}>
                  <div className="bg-white rounded-2xl p-6 border border-border shadow-card">
                    <div className="w-10 h-10 rounded-xl bg-brand-light flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-brand-blue" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </RevealSection>
              );
            })}
          </div>
        </RevealSection>
      </div>
    </section>
  );
}

/* ─── Footer ─────────────────────────────────────────────── */
function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-brand-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-3 gap-8 pb-10 border-b border-white/10">
          {/* Brand column */}
          <div>
            <div className="font-display font-bold text-lg mb-3">
              Best Online Assessment Platform
            </div>
            <p className="text-white/55 text-sm leading-relaxed">
              The most comprehensive assessment solution for modern recruitment
              teams.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-4">
              Navigation
            </div>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                    data-ocid="nav.link"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-4">
              Company
            </div>
            <a
              href="https://myanatomy.ai/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors group mb-3"
              data-ocid="footer.link"
            >
              MyAnatomy
              <ExternalLink className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 transition-opacity" />
            </a>
            <p className="text-xs text-white/40 leading-relaxed">
              Transforming the way organizations assess and hire talent.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/45">
            © {currentYear} MyAnatomy. All rights reserved.
          </p>
          <a
            href="https://myanatomy.ai/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-white/35 hover:text-white/70 transition-colors"
            data-ocid="footer.link"
          >
            myanatomy.ai
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ─── App ────────────────────────────────────────────────── */
export default function App() {
  return (
    <div className="min-h-screen font-body">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <FeaturesSection />
        <UseCasesSection />
        <BenefitsSection />
        <CompanySection />
      </main>
      <Footer />
    </div>
  );
}

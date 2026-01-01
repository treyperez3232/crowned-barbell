import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Shield,
  HeartPulse,
  Dumbbell,
  Compass,
  CheckCircle2,
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Menu,
  X,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

/**
 * ✅ Single-file starter site
 * - Edit BRAND + sections below to match your business
 * - No backend needed; the form generates a mailto link
 */

export default function Website() {
  const BRAND = {
    name: "Crown & Barbell Athletics",
    tagline: "Clean, athletic coaching + custom programs built to get you in the best shape of your life.",
    ctaPrimary: "Apply for Coaching",
    ctaSecondary: "View Offers",
    email: "you@example.com",
    phone: "(555) 555-5555",
    location: "Tucson, AZ",
  };

  const nav = useMemo(
    () => [
      { label: "Home", href: "#home" },
      { label: "Services", href: "#services" },
      { label: "Offers", href: "#offers" },
      { label: "HERO", href: "#hero-programs" },
      { label: "Start Here", href: "#start-here" },
      { label: "FAQ", href: "#faq" },
      { label: "Contact", href: "#contact" },
    ],
    []
  );

  const services = useMemo(
    () => [
      {
        icon: Dumbbell,
        title: "Custom Workout Programs",
        desc: "Training built around your goal, schedule, and available equipment.",
        bullets: [
          "Strength + conditioning plan",
          "Clear progression + deloads",
          "Warmups + cooldowns included",
        ],
      },
      {
        icon: HeartPulse,
        title: "1:1 Coaching",
        desc: "Accountability + adjustments so you keep progressing (and don’t get hurt).",
        bullets: [
          "Weekly check-ins",
          "Form + technique feedback",
          "Nutrition habit guidance",
        ],
      },
      {
        icon: Shield,
        title: "Tactical Athlete Option",
        desc: "Work capacity, durability, and conditioning that carries over to real performance.",
        bullets: [
          "Zone 2 + intervals",
          "Ruck/run progressions",
          "Mobility + recovery focus",
        ],
      },
      {
        icon: Compass,
        title: "Program Audits",
        desc: "Already training? I’ll review and optimize your plan so you stop spinning wheels.",
        bullets: [
          "Volume/intensity cleanup",
          "Weak-point fix",
          "Simple weekly structure",
        ],
      },
    ],
    []
  );

  const projects = useMemo(
    () => [
      {
        title: "Lean & Strong (12-Week Cut)",
        tag: "Transformation",
        desc: "A structured strength plan + conditioning that tightens up fast without burning you out.",
        metric: "Result: -8–15 lb",
      },
      {
        title: "Strength Builder (8-Week Cycle)",
        tag: "Program",
        desc: "Progressive overload with smart accessories, plus recovery built in so you stay durable.",
        metric: "Result: +25–60 lb",
      },
      {
        title: "Work Capacity (Tactical)",
        tag: "Performance",
        desc: "Intervals, zones, carries, and strength — built for people who want to feel capable.",
        metric: "Result: -3–8 min",
      },
    ],
    []
  );

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <ThemeVars />
      <TopNav brand={BRAND} nav={nav} />

      <main>
        <Hero brand={BRAND} />
        <LogosStrip />
        <Services services={services} />
        <Work projects={projects} />
        <Testimonials />
        <Pricing />
        <HeroPrograms />
        <StartHere />
        <FAQ />
        <Contact brand={BRAND} />
      </main>

      <Footer brand={BRAND} nav={nav} />
    </div>
  );
}

function ThemeVars() {
  return (
    <style>{`
      /* Clean athletic palette: navy primary + muted red accent (red/white/blue) */
      :root {
        --background: 0 0% 100%;
        --foreground: 222 47% 11%;
        --card: 0 0% 100%;
        --card-foreground: 222 47% 11%;
        --popover: 0 0% 100%;
        --popover-foreground: 222 47% 11%;
        --muted: 210 40% 96%;
        --muted-foreground: 215 16% 47%;
        --border: 214 32% 91%;
        --input: 214 32% 91%;
        --ring: 214 90% 35%;

        /* Primary = Navy */
        --primary: 214 90% 35%;
        --primary-foreground: 210 40% 98%;

        /* Secondary = soft slate */
        --secondary: 215 20% 95%;
        --secondary-foreground: 222 47% 11%;

        /* Accent = muted red */
        --accent: 356 78% 54%;
        --accent-foreground: 210 40% 98%;

        --destructive: 0 84% 60%;
        --destructive-foreground: 210 40% 98%;

        --radius: 1.25rem;
      }

      .dark {
        --background: 222 47% 7%;
        --foreground: 210 40% 98%;
        --card: 222 47% 9%;
        --card-foreground: 210 40% 98%;
        --popover: 222 47% 9%;
        --popover-foreground: 210 40% 98%;
        --muted: 217 33% 14%;
        --muted-foreground: 215 20% 70%;
        --border: 217 33% 18%;
        --input: 217 33% 18%;
        --ring: 214 90% 45%;

        /* Primary = Navy (brighter in dark mode) */
        --primary: 214 90% 55%;
        --primary-foreground: 222 47% 8%;

        /* Secondary */
        --secondary: 217 33% 14%;
        --secondary-foreground: 210 40% 98%;

        /* Accent = muted red */
        --accent: 356 78% 56%;
        --accent-foreground: 210 40% 98%;

        --destructive: 0 84% 60%;
        --destructive-foreground: 210 40% 98%;
      }
    `}</style>
  );
}

function TopNav({ brand, nav }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="#home" className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-2xl border shadow-sm bg-gradient-to-br from-[hsl(var(--primary))] to-[hsl(var(--accent))]" />
          <div className="leading-tight">
            <div className="font-semibold">{brand.name}</div>
            <div className="text-xs text-muted-foreground">{brand.tagline}</div>
          </div>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
          <Button asChild>
            <a href="#contact">{brand.ctaPrimary}</a>
          </Button>
        </nav>

        <button
          className="inline-flex items-center justify-center rounded-xl border p-2 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t bg-background md:hidden">
          <div className="mx-auto max-w-6xl px-4 py-3">
            <div className="flex flex-col gap-3">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-xl px-2 py-2 text-sm text-muted-foreground hover:bg-muted"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <Button asChild className="w-full">
                <a href="#contact" onClick={() => setOpen(false)}>
                  {brand.ctaPrimary}
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero({ brand }) {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-60">
        <div className="absolute -top-24 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full border blur-2xl" />
        <div className="absolute top-10 left-1/4 h-56 w-[28rem] -translate-x-1/2 rounded-full border blur-2xl" />
        <div className="absolute -bottom-40 left-1/3 h-72 w-[36rem] -translate-x-1/2 rounded-full border blur-2xl" />
      </div>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-2 md:items-center md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border bg-muted/20 px-3 py-1 text-xs text-muted-foreground">
            <CheckCircle2 className="h-4 w-4" />
            Fast, mobile-first, and easy to edit
          </div>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
            Custom workout programs.
            <span className="block">Coaching that gets you lean, strong, and capable.</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            You don’t need random workouts — you need a plan that fits your schedule, your equipment,
            and your goals. Crown & Barbell gives you a clear plan, progression you can trust, and coaching that keeps you consistent.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="rounded-2xl">
              <a href="#contact">
                {brand.ctaPrimary} <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-2xl">
              <a href="#offers">{brand.ctaSecondary}</a>
            </Button>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3">
            <Stat label="Custom plan" value="7 days" />
            <Stat label="Weekly updates" value="Yes" />
            <Stat label="Built for" value="Real life" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="relative"
        >
          <Card className="rounded-3xl shadow-sm">
            <CardHeader>
              <CardTitle>Quick Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <FeatureLine title="Clear sections" desc="Hero, services, proof, pricing, FAQ, contact." />
              <FeatureLine title="Modern design" desc="Soft shadows, big radius, roomy spacing." />
              <FeatureLine title="Easy edits" desc="Change text in one place and ship." />
              <div className="rounded-2xl border bg-muted/40 p-4 text-sm text-muted-foreground">
                Tip: Replace the placeholder content with your real services, results, and
                photos. If you want, I can tailor this to a specific brand.
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-2xl border bg-background p-3 shadow-sm">
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="mt-1 text-lg font-semibold">{value}</div>
    </div>
  );
}

function FeatureLine({ title, desc }) {
  return (
    <div className="flex gap-3">
      <div className="mt-1 h-5 w-5 rounded-xl border bg-gradient-to-br from-[hsl(var(--primary))] to-[hsl(var(--accent))]" />
      <div>
        <div className="font-medium">{title}</div>
        <div className="text-sm text-muted-foreground">{desc}</div>
      </div>
    </div>
  );
}

function LogosStrip() {
  return (
    <section className="border-y bg-muted/20">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="text-center text-xs text-muted-foreground">
          Replace these with partners, certifications, or media mentions
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-12 rounded-2xl border bg-background shadow-sm"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Services({ services }) {
  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-16">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-semibold tracking-tight">Services</h2>
        <p className="mt-3 text-muted-foreground">
          Keep it simple: what you do, who it’s for, and what outcome they can expect.
        </p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {services.map((s) => (
          <Card key={s.title} className="rounded-3xl shadow-sm">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="rounded-2xl border p-2 text-[hsl(var(--primary))]">
                  <s.icon className="h-5 w-5" />
                </div>
                <div>
                  <CardTitle>{s.title}</CardTitle>
                  <div className="text-sm text-muted-foreground">{s.desc}</div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                {s.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function Work({ projects }) {
  return (
    <section id="work" className="border-y bg-muted/10">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight">Selected work</h2>
            <p className="mt-3 text-muted-foreground">
              Swap these for your real results: before/after, screenshots, or client wins.
            </p>
          </div>
          <Button asChild variant="outline" className="rounded-2xl">
            <a href="#contact">Ask about a custom build</a>
          </Button>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {projects.map((p) => (
            <Card key={p.title} className="rounded-3xl shadow-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="text-xs text-muted-foreground">{p.tag}</div>
                  <div className="text-xs font-medium">{p.metric}</div>
                </div>
                <CardTitle className="mt-2">{p.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-32 rounded-2xl border bg-background" />
                <p className="mt-4 text-sm text-muted-foreground">{p.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const items = [
    {
      name: "Client Name",
      role: "Busy professional",
      quote:
        "I finally had a plan that fit my schedule. Strength went up and I leaned out without guessing.",
    },
    {
      name: "Client Name",
      role: "Former athlete",
      quote:
        "The weekly check-ins kept me consistent. My conditioning improved and my joints feel better.",
    },
    {
      name: "Client Name",
      role: "Tactical athlete",
      quote:
        "Durable, repeatable training. I can run, lift, and recover without feeling smoked all the time.",
    },
  ];

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-semibold tracking-tight">Results</h2>
        <p className="mt-3 text-muted-foreground">
          Add real testimonials as you collect them. Specific outcomes beat hype every time.
        </p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {items.map((t) => (
          <Card key={t.quote} className="rounded-3xl shadow-sm">
            <CardContent className="pt-6">
              <p className="text-sm leading-relaxed">“{t.quote}”</p>
              <div className="mt-4 text-sm font-medium">{t.name}</div>
              <div className="text-xs text-muted-foreground">{t.role}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function Pricing() {
  const [plan, setPlan] = useState("coaching");

  const tiers = {
    coaching: [
      {
        name: "Programs Membership",
        price: "$40/mo",
        blurb: "High‑volume training system — no guessing, no fluff.",
        features: [
          "Full program library (all current + future)",
          "All HERO programs included immediately",
          "Monthly training block (strength + conditioning)",
          "Video demo library with clear coaching cues",
          "Progressions + deloads built in",
          "Cancel anytime",
        ],
        cta: "Start Membership",
        // Stripe Payment Link (recurring)
        checkoutUrl: "https://buy.stripe.com/test_28E6oH1Ah7eS6WyejE4Ja00",
      },
      {
        name: "1:1 Coaching",
        price: "$70/mo",
        blurb: "Personalized adjustments with accountability.",
        features: [
          "Everything in Programs Membership",
          "Weekly check‑ins",
          "Program adjustments based on progress",
          "Technique feedback (video review)",
        ],
        cta: "Apply for 1:1",
        highlight: true,
        // Stripe Payment Link (recurring)
        checkoutUrl: "https://buy.stripe.com/REPLACE_ME_COACHING_70_MO",
      },
      {
        name: "Elite Coaching",
        price: "$100/mo",
        blurb: "Higher‑touch coaching for faster results.",
        features: [
          "Everything in 1:1 Coaching",
          "Priority responses",
          "2× check‑ins per week",
          "Custom conditioning + recovery focus",
        ],
        cta: "Apply for Elite",
        // Stripe Payment Link (recurring)
        checkoutUrl: "https://buy.stripe.com/REPLACE_ME_ELITE_100_MO",
      },
    ],
    programs: [
      {
        name: "HERO: Captain America",
        price: "$25",
        blurb: "Strength, grit, and athletic capacity.",
        features: ["8‑week plan", "Strength + conditioning", "Minimal‑equipment option"],
        cta: "Buy Captain America",
        checkoutUrl: "https://buy.stripe.com/REPLACE_ME_CAPTAIN_AMERICA_25",
      },
      {
        name: "HERO: Thor",
        price: "$25",
        blurb: "Power, size, and work capacity.",
        features: ["8‑week plan", "Hypertrophy + strength", "Conditioning finishers"],
        cta: "Buy Thor",
        highlight: true,
        checkoutUrl: "https://buy.stripe.com/REPLACE_ME_THOR_25",
      },
      {
        name: "HERO: Iron Will",
        price: "$25",
        blurb: "Durability, engines, and mental toughness.",
        features: ["6‑week plan", "Intervals + Zone 2", "Recovery protocols"],
        cta: "Buy Iron Will",
        checkoutUrl: "https://buy.stripe.com/REPLACE_ME_IRON_WILL_25",
      },
    ],
  };

  const options = tiers[plan];

  return (
    <section id="offers" className="border-y bg-muted/10">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight">Offers & Checkout</h2>
            <p className="mt-3 text-muted-foreground">
              Choose a monthly plan (membership/coaching) or grab a standalone HERO program (one-time).
            </p>
          </div>

          <div className="w-full md:w-56">
            <Select value={plan} onValueChange={setPlan}>
              <SelectTrigger className="rounded-2xl">
                <SelectValue placeholder="Choose" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="coaching">Monthly Plans</SelectItem>
                <SelectItem value="programs">Standalone HERO Programs</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {options.map((t) => (
            <Card
              key={t.name}
              className={`rounded-3xl shadow-sm ${t.highlight ? "border-foreground/30" : ""}`}
            >
              <CardHeader>
                <div className="flex items-baseline justify-between">
                  <CardTitle>{t.name}</CardTitle>
                  {t.highlight && (
                    <span className="rounded-full border bg-background px-2 py-1 text-xs">
                      Most popular
                    </span>
                  )}
                </div>
                <div className="mt-2 text-3xl font-semibold">{t.price}</div>
                <div className="text-sm text-muted-foreground">{t.blurb}</div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2 text-sm">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  className="w-full rounded-2xl"
                  variant={t.highlight ? "default" : "outline"}
                >
                  <a
                    href={t.checkoutUrl ?? "#contact"}
                    {...(t.checkoutUrl
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                  >
                    {t.cta}
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-6 rounded-3xl border bg-background p-4 text-sm text-muted-foreground">
          <div className="font-medium text-foreground">Delivery after purchase</div>
          <div className="mt-1">
            Set each Payment Link to redirect to a Thank You page where you share the program file
            (PDF / Notion / Trainerize). If you want automated delivery, I can add a simple
            integration path.
          </div>
          Payments are set up via Stripe <span className="font-medium">Payment Links</span> (no backend needed).
          Make <span className="font-medium">recurring</span> Payment Links for the monthly plans and <span className="font-medium">one-time</span>
          Payment Links for the HERO programs. Paste each link into the matching
          <code className="mx-1 rounded bg-muted px-1 py-0.5">checkoutUrl</code> field.
          Stripe will handle checkout, receipts, and post-payment redirects.
        </div>
      </div>
    </section>
  );
}

function HeroPrograms() {
  const programs = [
    {
      id: "captain",
      title: "HERO: Captain America",
      price: "$25 one-time",
      subtitle: "Strength, grit, and athletic capacity.",
      highlights: [
        "8-week structured plan",
        "Strength + conditioning",
        "Minimal-equipment option",
        "Built-in progression + deloads",
      ],
      whoFor: [
        "You want strength + conditioning (not random workouts)",
        "You want to feel capable — athletic, durable, and ready",
        "You can train 4–5 days/week",
      ],
      notFor: [
        "Extreme bodybuilding splits only",
        "Cardio-only plans",
        "People who refuse to follow progression",
      ],
      included: [
        "PDF program (mobile-friendly)",
        "Warmups + conditioning included",
        "Progression guide + deload week",
      ],
      cta: "Buy Captain America — $25",
      checkoutUrl: "https://buy.stripe.com/REPLACE_ME_CAPTAIN_AMERICA_25",
    },
    {
      id: "thor",
      title: "HERO: Thor",
      price: "$25 one-time",
      subtitle: "Power, size, and work capacity.",
      highlights: [
        "8-week strength + size",
        "Heavy work + smart accessories",
        "Conditioning finishers",
        "Recovery-friendly structure",
      ],
      whoFor: [
        "You want to get bigger and stronger (without being smoked)",
        "You like heavy lifts and clear progression",
        "You can train 4–5 days/week",
      ],
      notFor: [
        "People who skip recovery",
        "People who want a random daily WOD",
        "Anyone who hates tracking loads",
      ],
      included: [
        "PDF program (mobile-friendly)",
        "Warmups + finishers",
        "Progression guide + deload week",
      ],
      cta: "Buy Thor — $25",
      checkoutUrl: "https://buy.stripe.com/REPLACE_ME_THOR_25",
      highlight: true,
    },
    {
      id: "ironwill",
      title: "HERO: Iron Will",
      price: "$25 one-time",
      subtitle: "Durability, engines, and mental toughness.",
      highlights: [
        "6-week engine build",
        "Intervals + Zone 2",
        "Recovery protocols",
        "Repeatable weekly structure",
      ],
      whoFor: [
        "You want better conditioning without breaking down",
        "You want a plan that’s repeatable week to week",
        "You want durability + work capacity",
      ],
      notFor: [
        "All-out intensity every day",
        "No patience for Zone 2",
        "Skipping warmups and mobility",
      ],
      included: [
        "PDF program (mobile-friendly)",
        "Warmups + conditioning sessions",
        "Recovery + pacing guidance",
      ],
      cta: "Buy Iron Will — $25",
      checkoutUrl: "https://buy.stripe.com/REPLACE_ME_IRON_WILL_25",
    },
  ];

  const [active, setActive] = useState(programs[0]);

  return (
    <section id="hero-programs" className="border-y bg-muted/10">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight">HERO Programs</h2>
            <p className="mt-3 text-muted-foreground">
              Standalone, one-time buys. Want everything? The <span className="font-medium text-foreground">$40/mo Programs Membership</span>
              includes <span className="font-medium text-foreground">all</span> HERO programs immediately.
            </p>
          </div>
          <Button asChild variant="outline" className="rounded-2xl">
            <a href="#offers">Get full access ($40/mo)</a>
          </Button>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {programs.map((p) => (
            <Card
              key={p.id}
              className={`rounded-3xl shadow-sm cursor-pointer transition ${p.highlight ? "border-foreground/30" : ""}`}
              onClick={() => setActive(p)}
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="text-xs text-muted-foreground">One-time</div>
                  <div className="text-xs font-medium">{p.price}</div>
                </div>
                <CardTitle className="mt-2">{p.title}</CardTitle>
                <div className="text-sm text-muted-foreground">{p.subtitle}</div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-5">
          <Card className="rounded-3xl shadow-sm md:col-span-3">
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <CardTitle>{active.title}</CardTitle>
                  <div className="text-sm text-muted-foreground">{active.subtitle}</div>
                </div>
                <div className="text-sm font-medium">{active.price}</div>
              </div>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border bg-muted/10 p-4">
                  <div className="font-medium">Who it’s for</div>
                  <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                    {active.whoFor.map((x) => (
                      <li key={x}>• {x}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border bg-muted/10 p-4">
                  <div className="font-medium">Not for</div>
                  <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                    {active.notFor.map((x) => (
                      <li key={x}>• {x}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-2xl border bg-muted/10 p-4">
                <div className="font-medium">What’s included</div>
                <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                  {active.included.map((x) => (
                    <li key={x}>• {x}</li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button asChild size="lg" className="rounded-2xl">
                  <a href={active.checkoutUrl} target="_blank" rel="noreferrer">
                    {active.cta}
                  </a>
                </Button>
                <div className="text-sm text-muted-foreground">Already a member? You already have access.</div>
              </div>

              <div className="rounded-2xl border bg-background p-4 text-sm text-muted-foreground">
                <span className="font-medium text-foreground">Upgrade path:</span> If you like this program,
                the <span className="font-medium text-foreground">$40/mo Programs Membership</span> gives you
                <span className="font-medium text-foreground"> every HERO program</span> + monthly training blocks.
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl shadow-sm md:col-span-2">
            <CardHeader>
              <CardTitle>After you buy</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <div><span className="font-medium text-foreground">1)</span> Stripe checkout completes.</div>
              <div><span className="font-medium text-foreground">2)</span> You land on a Thank You page (your link).</div>
              <div><span className="font-medium text-foreground">3)</span> You get the program file + instructions.</div>
              <div className="rounded-2xl border bg-muted/10 p-4">
                Recommended: create a Thank You page that offers the $40/mo membership after a $25 purchase.
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

function StartHere() {
  return (
    <section id="start-here" className="mx-auto max-w-6xl px-4 py-16">
      <div className="grid gap-6 md:grid-cols-2 md:items-start">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight">Start Here</h2>
          <p className="mt-3 text-muted-foreground">
            Welcome to Crown & Barbell. You don’t need more workouts — you need a system.
            Use this page to pick your starting point and stay consistent.
          </p>

          <div className="mt-6 grid gap-4">
            <Card className="rounded-3xl shadow-sm">
              <CardHeader>
                <CardTitle>Step 1 — Choose your path</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <div className="rounded-2xl border bg-muted/10 p-4">
                  <div className="font-medium text-foreground">Option A (Recommended): Monthly Training Block</div>
                  <div className="mt-1">If you’re not sure where to start, start here. It’s built for most members.</div>
                </div>
                <div className="rounded-2xl border bg-muted/10 p-4">
                  <div className="font-medium text-foreground">Option B: Pick a HERO Program</div>
                  <div className="mt-1">Choose one HERO program, run it start-to-finish, then reassess.</div>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-3xl shadow-sm">
              <CardHeader>
                <CardTitle>Step 2 — Train the system correctly</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <div>• Follow the prescribed days/week.</div>
                <div>• Keep intensity honest (don’t redline daily).</div>
                <div>• Progress when reps look clean and bar speed is good.</div>
                <div>• Take deloads seriously — they keep you progressing.</div>
                <div className="mt-3 rounded-2xl border bg-background p-4">
                  <span className="font-medium text-foreground">Rule:</span> Consistency beats intensity.
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-3xl shadow-sm">
              <CardHeader>
                <CardTitle>Step 3 — Use the video library</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <div>• Watch setup once.</div>
                <div>• Learn the coaching cues.</div>
                <div>• Train with confidence.</div>
              </CardContent>
            </Card>

            <Card className="rounded-3xl shadow-sm">
              <CardHeader>
                <CardTitle>Step 4 — When to switch</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <div>• Finished a HERO program → move to the Monthly Block.</div>
                <div>• Feeling beat up → choose a lower-volume block next cycle.</div>
                <div>• Stalled → reset and rebuild with clean progression.</div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button asChild className="rounded-2xl" size="lg">
              <a href="#offers">View Plans</a>
            </Button>
            <Button asChild className="rounded-2xl" size="lg" variant="outline">
              <a href="#hero-programs">Browse HERO Programs</a>
            </Button>
          </div>
        </div>

        <Card className="rounded-3xl shadow-sm">
          <CardHeader>
            <CardTitle>Member Checklist</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4" />
              <div>Pick a path (Monthly Block or one HERO program).</div>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4" />
              <div>Schedule your training days like appointments.</div>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4" />
              <div>Track loads/reps. Progress = data.</div>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4" />
              <div>Use the video library for movement standards.</div>
            </div>
            <div className="rounded-2xl border bg-muted/10 p-4">
              Want this to be members-only? If you move to Next.js later, we can make this a protected route.
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section id="faq" className="mx-auto max-w-6xl px-4 py-16">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-semibold tracking-tight">FAQ</h2>
        <p className="mt-3 text-muted-foreground">
          Quick answers to the most common questions.
        </p>
      </div>

      <div className="mt-8">
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger>Who is this coaching for?</AccordionTrigger>
            <AccordionContent>
              People who want a clear plan and real progress — fat loss, strength, conditioning,
              or all three. Beginners to advanced are welcome.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>Do I need a gym?</AccordionTrigger>
            <AccordionContent>
              No. I can build your plan for a full gym, a garage setup, or minimal equipment.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>How fast will I see results?</AccordionTrigger>
            <AccordionContent>
              Most people feel better in 1–2 weeks (energy, confidence). Visible changes typically
              show in 3–6 weeks if nutrition and consistency are solid.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-4">
            <AccordionTrigger>How does the custom program process work?</AccordionTrigger>
            <AccordionContent>
              You fill out an intake form (goal, schedule, equipment, injuries). Then you get a custom
              plan with warmups, workouts, conditioning, and progression guidance.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  );
}

function Contact({ brand }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const mailto = useMemo(() => {
    const subject = encodeURIComponent(`Website inquiry from ${name || ""}`.trim());
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    return `mailto:${brand.email}?subject=${subject}&body=${body}`;
  }, [brand.email, name, email, message]);

  return (
    <section id="contact" className="border-t bg-muted/10">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-16 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight">Contact</h2>
          <p className="mt-3 text-muted-foreground">
            Tell people exactly what to do next. Make it easy.
          </p>

          <div className="mt-6 grid gap-3">
            <ContactRow icon={Mail} label={brand.email} />
            <ContactRow icon={Phone} label={brand.phone} />
            <ContactRow icon={MapPin} label={brand.location} />
          </div>

          <Card className="mt-6 rounded-3xl shadow-sm">
            <CardContent className="pt-6 text-sm text-muted-foreground">
              Want this tailored to your exact brand (House of Perez, Vets Cycle, coaching,
              etc.)? Tell me: brand name, your main offer, and the vibe (minimal / bold /
              tactical / luxury).
            </CardContent>
          </Card>
        </div>

        <Card className="rounded-3xl shadow-sm">
          <CardHeader>
            <CardTitle>Send a message</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Input
              className="rounded-2xl"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Input
              className="rounded-2xl"
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Textarea
              className="min-h-32 rounded-2xl"
              placeholder="What do you need help with?"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button asChild className="rounded-2xl" size="lg">
                <a href={mailto}>Open email draft</a>
              </Button>
              <div className="text-xs text-muted-foreground">
                This opens your email app with the message pre-filled.
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function ContactRow({ icon: Icon, label }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border bg-background p-3 shadow-sm">
      <div className="rounded-2xl border p-2 text-[hsl(var(--primary))]">
      <Icon className="h-4 w-4" />
    </div>
      <div className="text-sm">{label}</div>
    </div>
  );
}

function Footer({ brand, nav }) {
  return (
    <footer className="border-t">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="font-semibold">{brand.name}</div>
            <div className="text-sm text-muted-foreground">{brand.tagline}</div>
          </div>
          <div className="flex flex-wrap gap-4">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
        <div className="mt-8 text-xs text-muted-foreground">
          © {new Date().getFullYear()} {brand.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

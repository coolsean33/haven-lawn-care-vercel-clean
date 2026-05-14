import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Flower2,
  Leaf,
  MapPin,
  Menu,
  Phone,
  Scissors,
  ShieldCheck,
  Sparkles,
  Star,
  Trees,
  X,
} from "lucide-react";

const services = [
  {
    icon: Leaf,
    title: "Weekly Lawn Cutting",
    price: "From $45",
    description:
      "Reliable mowing for homeowners who want a clean, consistent yard without the hassle.",
    bullets: ["Weekly or bi-weekly visits", "Clean, even cuts", "Grass clippings tidied"],
  },
  {
    icon: Scissors,
    title: "Trimming & Edging",
    price: "Included with cuts",
    description:
      "Sharp edges around walkways, driveways, garden beds, and fence lines for a finished look.",
    bullets: ["Walkway and curb edging", "Fence-line trimming", "Neat post-service cleanup"],
  },
  {
    icon: Sparkles,
    title: "Spring & Fall Cleanups",
    price: "Custom quote",
    description:
      "Seasonal resets for leaves, branches, overgrowth, and yards that need attention fast.",
    bullets: ["Leaf and debris removal", "Garden-bed cleanup", "Curb-appeal refresh"],
  },
  {
    icon: Trees,
    title: "Hedge & Yard Maintenance",
    price: "Custom quote",
    description:
      "Light trimming, yard touch-ups, and property upkeep for a cleaner outdoor space.",
    bullets: ["Hedge touch-ups", "Small property maintenance", "One-time or ongoing support"],
  },
];

const packages = [
  {
    label: "Most Popular",
    name: "Recurring Lawn Care",
    price: "Weekly service",
    intro: "Built for busy homeowners who want their property handled consistently.",
    features: [
      "Lawn cutting",
      "Trimming and edging",
      "Quick post-cut tidy",
      "Priority scheduling",
      "Simple recurring communication",
    ],
  },
  {
    label: "Fast Quote",
    name: "One-Time Yard Reset",
    price: "Quoted by photo",
    intro: "Ideal before a gathering, listing photos, or getting a neglected yard back in shape.",
    features: [
      "Clean-up based on yard condition",
      "Leaf, branch, and debris removal",
      "Light hedge or edge touch-ups",
      "Photo-based estimate available",
      "Clear scope before work starts",
    ],
  },
];

const trustPoints = [
  {
    icon: Clock3,
    title: "Reliable Service",
    copy: "Clear scheduling, quick replies, and a simple process from quote to completion.",
  },
  {
    icon: ShieldCheck,
    title: "Handled With Care",
    copy: "Your lawn is treated like it belongs to a neighbour, because local reputation matters.",
  },
  {
    icon: MapPin,
    title: "Toronto & Nearby Areas",
    copy: "Serving homeowners across Toronto and surrounding neighbourhoods.",
  },
];

const gallery = [
  {
    title: "Fresh weekly cuts",
    image:
      "https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1400&q=80",
  },
  {
    title: "Clean curb appeal",
    image:
      "https://images.unsplash.com/photo-1592150621744-aca64f48394a?auto=format&fit=crop&w=1400&q=80",
  },
  {
    title: "Seasonal yard resets",
    image:
      "https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&w=1400&q=80",
  },
  {
    title: "Detail-focused maintenance",
    image:
      "https://images.unsplash.com/photo-1599685315640-424580ee22da?auto=format&fit=crop&w=1400&q=80",
  },
];

const testimonials = [
  {
    quote:
      "Sean made the process simple. I sent photos, got a clear quote, and the yard looked excellent after.",
    name: "Toronto homeowner",
  },
  {
    quote:
      "Exactly what I wanted: on-time lawn care, clean edging, and no need to chase anyone down.",
    name: "Scarborough customer",
  },
  {
    quote:
      "The yard looked noticeably sharper. Great local service and easy communication.",
    name: "North York customer",
  },
];

const nav = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Quote", href: "#quote" },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

function SectionHeading({ eyebrow, title, copy, centered = false }) {
  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-emerald-700">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {copy ? <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">{copy}</p> : null}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    address: "",
    message: "",
    website: "",
  });

  const stats = useMemo(
    () => [
      { value: "Local", label: "Toronto-area service" },
      { value: "Fast", label: "Photo quotes welcome" },
      { value: "Clean", label: "Cuts, edges, cleanup" },
    ],
    [],
  );

  const handleChange = (key) => (event) => {
    setForm((current) => ({ ...current, [key]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(payload.error || "Quote request could not be sent.");
      }

      setSubmitted(true);
      setForm({
        name: "",
        email: "",
        phone: "",
        service: "",
        address: "",
        message: "",
        website: "",
      });
    } catch (error) {
      setSubmitError(
        error?.message ||
          "Something went wrong. Please call or text 647-204-4200 instead.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f4ec] text-slate-950">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/40 bg-[#f7f4ec]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-900 text-white shadow-lg shadow-emerald-950/15">
              <Flower2 className="h-5 w-5" />
            </div>
            <div>
              <div className="text-lg font-black leading-none tracking-tight">Haven Lawn Care</div>
              <div className="mt-1 text-xs font-medium text-slate-500">Toronto & surrounding areas</div>
            </div>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {nav.map((link) => (
              <a key={link.href} href={link.href} className="text-sm font-semibold text-slate-700 transition hover:text-emerald-800">
                {link.label}
              </a>
            ))}
            <a
              href="#quote"
              className="rounded-full bg-emerald-900 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-950/15 transition hover:-translate-y-0.5 hover:bg-emerald-800"
            >
              Get a Free Quote
            </a>
          </nav>

          <button
            type="button"
            aria-label="Toggle menu"
            className="rounded-2xl border border-slate-200 bg-white p-3 text-slate-900 lg:hidden"
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {menuOpen ? (
          <div className="border-t border-slate-200 bg-[#f7f4ec] px-5 py-5 lg:hidden">
            <div className="mx-auto flex max-w-7xl flex-col gap-4">
              {nav.map((link) => (
                <a key={link.href} href={link.href} className="font-semibold text-slate-800" onClick={() => setMenuOpen(false)}>
                  {link.label}
                </a>
              ))}
              <a href="#quote" className="rounded-full bg-emerald-900 px-5 py-3 text-center font-bold text-white" onClick={() => setMenuOpen(false)}>
                Get a Free Quote
              </a>
            </div>
          </div>
        ) : null}
      </header>

      <main>
        <section id="home" className="relative overflow-hidden pb-20 pt-32 sm:pt-36 lg:min-h-screen lg:pb-28">
          <div className="absolute inset-0">
            <div className="absolute left-[-10rem] top-24 h-80 w-80 rounded-full bg-lime-200/55 blur-3xl" />
            <div className="absolute right-[-8rem] top-10 h-96 w-96 rounded-full bg-emerald-200/60 blur-3xl" />
            <div className="absolute bottom-[-8rem] left-1/3 h-80 w-80 rounded-full bg-amber-100 blur-3xl" />
          </div>

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:px-10">
            <motion.div variants={container} initial="hidden" animate="show">
              <motion.div variants={item} className="inline-flex items-center gap-2 rounded-full border border-emerald-900/10 bg-white/80 px-4 py-2 text-sm font-bold text-emerald-900 shadow-sm">
                <Leaf className="h-4 w-4" />
                Reliable lawn care for busy Toronto homeowners
              </motion.div>

              <motion.h1 variants={item} className="mt-7 max-w-5xl text-5xl font-black leading-[0.98] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
                A cleaner yard,
                <span className="block text-emerald-900">without chasing down the work.</span>
              </motion.h1>

              <motion.p variants={item} className="mt-7 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
                Haven Lawn Care provides lawn cutting, seasonal cleanups, and property maintenance for homeowners who want their yard handled right.
              </motion.p>

              <motion.div variants={item} className="mt-9 flex flex-col gap-4 sm:flex-row">
                <a href="#quote" className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-900 px-7 py-4 text-base font-bold text-white shadow-2xl shadow-emerald-950/20 transition hover:-translate-y-1 hover:bg-emerald-800">
                  Get a Free Quote <ArrowRight className="h-4 w-4" />
                </a>
                <a href="tel:+16472044200" className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white/85 px-7 py-4 text-base font-bold text-slate-950 shadow-lg shadow-slate-900/5 transition hover:-translate-y-1 hover:border-emerald-800">
                  <Phone className="h-4 w-4" /> Call Sean
                </a>
              </motion.div>

              <motion.div variants={item} className="mt-10 grid gap-4 sm:grid-cols-3">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-[1.75rem] border border-white/70 bg-white/80 p-5 shadow-xl shadow-slate-900/[0.05] backdrop-blur-sm">
                    <div className="text-xl font-black text-emerald-900">{stat.value}</div>
                    <div className="mt-1 text-sm font-medium leading-6 text-slate-600">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.97, y: 18 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }} className="relative">
              <div className="absolute -inset-6 rounded-[3rem] bg-white/55 blur-2xl" />
              <div className="relative overflow-hidden rounded-[2.75rem] border border-white/80 bg-white p-3 shadow-2xl shadow-slate-950/15">
                <img
                  src="https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1600&q=85"
                  alt="Freshly maintained green lawn"
                  className="h-[560px] w-full rounded-[2.25rem] object-cover"
                />
                <div className="absolute bottom-7 left-7 right-7 rounded-[1.8rem] border border-white/30 bg-slate-950/80 p-5 text-white backdrop-blur-md">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-emerald-200">Local lawn care built on trust</p>
                      <p className="mt-1 text-xl font-black">Clean cuts. Clear quotes. Consistent service.</p>
                    </div>
                    <div className="hidden h-14 w-14 items-center justify-center rounded-2xl bg-white/15 sm:flex">
                      <Star className="h-6 w-6 fill-current text-amber-300" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="about" className="px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
            <div className="relative overflow-hidden rounded-[2.75rem] bg-emerald-950 p-4 shadow-2xl shadow-emerald-950/15">
              <img
                src="https://images.unsplash.com/photo-1599685315640-424580ee22da?auto=format&fit=crop&w=1500&q=85"
                alt="Lawn care equipment beside a manicured yard"
                className="h-[520px] w-full rounded-[2.25rem] object-cover"
              />
              <div className="absolute left-8 top-8 max-w-xs rounded-[1.75rem] bg-[#f7f4ec]/95 p-5 shadow-xl">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-700">Our Story</p>
                <p className="mt-3 text-lg font-black leading-7 text-slate-950">From one neighbour's lawn to a trusted local service.</p>
              </div>
            </div>

            <div>
              <SectionHeading
                eyebrow="Meet Haven Lawn Care"
                title="Built from simple work done properly."
                copy="Haven Lawn Care started with Sean cutting his neighbour’s lawn. The goal was never to overcomplicate it: show up, communicate clearly, do sharp work, and make the property look noticeably better. That same neighbour-first approach now shapes every quote, every cut, and every cleanup."
              />

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {trustPoints.map((point) => {
                  const Icon = point.icon;
                  return (
                    <div key={point.title} className="rounded-[1.75rem] border border-emerald-900/10 bg-white p-5 shadow-xl shadow-slate-900/[0.045]">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-900">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-5 text-base font-black text-slate-950">{point.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-slate-600">{point.copy}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="bg-white/70 px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Services & Pricing"
              title="Straightforward lawn care, with room for custom jobs."
              copy="These starting points make it easy to understand what Haven Lawn Care handles. Final pricing depends on property size, lawn condition, access, and service frequency."
              centered
            />

            <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <article key={service.title} className="group rounded-[2rem] border border-slate-200 bg-[#fbfaf5] p-6 shadow-xl shadow-slate-900/[0.04] transition hover:-translate-y-1 hover:border-emerald-900/25 hover:shadow-2xl hover:shadow-emerald-950/[0.08]">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-900 text-white shadow-lg shadow-emerald-950/15">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-6 text-xl font-black tracking-tight text-slate-950">{service.title}</h3>
                    <p className="mt-2 text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">{service.price}</p>
                    <p className="mt-4 text-sm leading-7 text-slate-600">{service.description}</p>
                    <ul className="mt-5 space-y-3">
                      {service.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2 text-sm font-medium leading-6 text-slate-700">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>

            <div className="mt-8 grid gap-5 lg:grid-cols-2">
              {packages.map((pkg) => (
                <article key={pkg.name} className="rounded-[2.4rem] bg-emerald-950 p-7 text-white shadow-2xl shadow-emerald-950/15 sm:p-8">
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <span className="inline-flex rounded-full bg-white/12 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-100">
                        {pkg.label}
                      </span>
                      <h3 className="mt-5 text-3xl font-black tracking-tight">{pkg.name}</h3>
                      <p className="mt-3 max-w-xl leading-7 text-emerald-50/85">{pkg.intro}</p>
                    </div>
                    <div className="rounded-[1.75rem] bg-white p-5 text-slate-950 shadow-xl">
                      <p className="text-sm font-semibold text-slate-500">Pricing</p>
                      <p className="mt-2 text-xl font-black text-emerald-950">{pkg.price}</p>
                    </div>
                  </div>
                  <div className="mt-7 grid gap-3 sm:grid-cols-2">
                    {pkg.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-3 text-sm font-semibold text-white">
                        <CheckCircle2 className="h-4 w-4 text-emerald-200" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
              <SectionHeading
                eyebrow="Our Work"
                title="The kind of curb appeal people notice from the street."
                copy="Use this section for real before-and-after photos as you build your portfolio. For launch, the layout is already ready to showcase cuts, cleanups, and property maintenance."
              />
              <div className="rounded-[2rem] border border-emerald-900/10 bg-white p-6 shadow-xl shadow-slate-900/[0.05]">
                <div className="flex items-center gap-3 text-emerald-900">
                  <CalendarDays className="h-5 w-5" />
                  <p className="font-black">Text photos for a faster quote.</p>
                </div>
                <p className="mt-3 leading-7 text-slate-600">
                  Show the lawn, edges, cleanup area, and property access. That makes quoting easier and faster.
                </p>
              </div>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {gallery.map((photo, index) => (
                <div key={photo.title} className={`group relative overflow-hidden rounded-[2.4rem] border border-white bg-slate-900 shadow-2xl shadow-slate-950/10 ${index === 0 || index === 3 ? "md:min-h-[420px]" : "md:min-h-[360px]"}`}>
                  <img src={photo.image} alt={photo.title} className="h-full min-h-[340px] w-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent p-6 pt-24">
                    <p className="text-xl font-black text-white">{photo.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-emerald-950 px-5 py-20 text-white sm:px-8 lg:px-10 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Why Homeowners Choose Us"
              title="Simple communication. Sharp results."
              copy="A local service business wins by making things easy. Haven Lawn Care is positioned around clear quotes, reliable follow-through, and work that makes homeowners feel looked after."
              centered
            />

            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {testimonials.map((testimonial) => (
                <div key={testimonial.name} className="rounded-[2rem] border border-white/10 bg-white/10 p-6 backdrop-blur-sm">
                  <div className="flex gap-1 text-amber-300">
                    {[...Array(5)].map((_, index) => (
                      <Star key={index} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-5 text-lg font-semibold leading-8 text-white">“{testimonial.quote}”</p>
                  <p className="mt-5 text-sm font-bold uppercase tracking-[0.18em] text-emerald-200">{testimonial.name}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="quote" className="px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-8 rounded-[3rem] bg-white p-5 shadow-2xl shadow-slate-950/[0.08] lg:grid-cols-[0.92fr_1.08fr] lg:p-8">
            <div className="rounded-[2.4rem] bg-[#eef4dc] p-7 sm:p-9">
              <SectionHeading
                eyebrow="Get Your Free Quote"
                title="Tell us what your yard needs."
                copy="Fill out the form and Haven Lawn Care will receive the quote request by text. For an even faster estimate, customers can also text photos directly to 647-204-4200."
              />

              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-4 rounded-3xl bg-white/85 p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-900 text-white">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-500">Call or text</p>
                    <a href="tel:+16472044200" className="text-lg font-black text-slate-950">647-204-4200</a>
                  </div>
                </div>
                <div className="flex items-center gap-4 rounded-3xl bg-white/85 p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-900 text-white">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-500">Service area</p>
                    <p className="text-lg font-black text-slate-950">Toronto & surrounding areas</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[2.4rem] border border-slate-200 bg-[#fcfbf7] p-6 sm:p-8">
              {submitted ? (
                <div className="flex h-full min-h-[560px] flex-col items-center justify-center rounded-[2rem] bg-emerald-50 px-6 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-900 text-white shadow-xl shadow-emerald-950/15">
                    <CheckCircle2 className="h-10 w-10" />
                  </div>
                  <h3 className="mt-7 text-3xl font-black text-slate-950">Quote request sent.</h3>
                  <p className="mt-4 max-w-md text-base leading-8 text-slate-600">
                    Haven Lawn Care received the request and will follow up by phone or text.
                  </p>
                  <button type="button" onClick={() => setSubmitted(false)} className="mt-7 rounded-full bg-emerald-900 px-6 py-3 font-bold text-white">
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="grid gap-4">
                  <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
                    <label>
                      Leave this field empty
                      <input
                        tabIndex="-1"
                        autoComplete="off"
                        value={form.website}
                        onChange={handleChange("website")}
                      />
                    </label>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="grid gap-2 text-sm font-bold text-slate-800">
                      Full Name
                      <input required value={form.name} onChange={handleChange("name")} className="rounded-2xl border border-slate-200 bg-white px-4 py-4 font-medium outline-none transition focus:border-emerald-800" placeholder="Your name" />
                    </label>
                    <label className="grid gap-2 text-sm font-bold text-slate-800">
                      Phone Number
                      <input required value={form.phone} onChange={handleChange("phone")} className="rounded-2xl border border-slate-200 bg-white px-4 py-4 font-medium outline-none transition focus:border-emerald-800" placeholder="416-000-0000" />
                    </label>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="grid gap-2 text-sm font-bold text-slate-800">
                      Email Address <span className="font-medium text-slate-500">(optional)</span>
                      <input type="email" value={form.email} onChange={handleChange("email")} className="rounded-2xl border border-slate-200 bg-white px-4 py-4 font-medium outline-none transition focus:border-emerald-800" placeholder="you@example.com" />
                    </label>
                    <label className="grid gap-2 text-sm font-bold text-slate-800">
                      Service Needed
                      <select required value={form.service} onChange={handleChange("service")} className="rounded-2xl border border-slate-200 bg-white px-4 py-4 font-medium outline-none transition focus:border-emerald-800">
                        <option value="">Select a service</option>
                        <option>Weekly lawn cutting</option>
                        <option>Bi-weekly lawn cutting</option>
                        <option>Spring or fall cleanup</option>
                        <option>Hedge or yard maintenance</option>
                        <option>Custom quote</option>
                      </select>
                    </label>
                  </div>
                  <label className="grid gap-2 text-sm font-bold text-slate-800">
                    Property Area / Address
                    <input value={form.address} onChange={handleChange("address")} className="rounded-2xl border border-slate-200 bg-white px-4 py-4 font-medium outline-none transition focus:border-emerald-800" placeholder="Neighbourhood or address" />
                  </label>
                  <label className="grid gap-2 text-sm font-bold text-slate-800">
                    Tell us about the yard
                    <textarea required value={form.message} onChange={handleChange("message")} className="min-h-36 resize-none rounded-2xl border border-slate-200 bg-white px-4 py-4 font-medium outline-none transition focus:border-emerald-800" placeholder="Lawn size, cleanup needs, frequency, or anything helpful..." />
                  </label>
                  {submitError ? (
                    <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm font-bold text-rose-700">{submitError}</p>
                  ) : null}
                  <button disabled={submitting} className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-emerald-900 px-7 py-4 text-base font-black text-white shadow-xl shadow-emerald-950/15 transition hover:-translate-y-0.5 hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-70">
                    {submitting ? "Sending Quote Request..." : "Send Quote Request"} <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-950 px-5 py-12 text-white sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-700 text-white">
                <Flower2 className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xl font-black">Haven Lawn Care</div>
                <div className="mt-1 text-sm text-slate-400">Reliable lawn care for busy Toronto homeowners.</div>
              </div>
            </div>
            <p className="mt-5 max-w-xl leading-7 text-slate-400">
              Lawn mowing, yard cleanups, garden maintenance, and seasonal property care in Toronto and the GTA.
            </p>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-400">Navigation</p>
            <div className="mt-5 grid gap-3">
              {nav.map((link) => (
                <a key={link.href} href={link.href} className="font-semibold text-slate-200 transition hover:text-white">
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-400">Contact</p>
            <div className="mt-5 grid gap-3 text-slate-200">
              <a href="tel:+16472044200" className="font-semibold hover:text-white">647-204-4200</a>
              <p className="font-semibold">Toronto & surrounding areas</p>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-3 border-t border-white/10 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Haven Lawn Care. All rights reserved.</p>
          <p>Built for GitHub + Vercel deployment.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;

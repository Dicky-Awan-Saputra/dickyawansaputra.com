import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Instagram, Youtube, Music2, Mail, Phone, MapPin, Sparkles } from "lucide-react";

// ======= CONFIGURABLE CONTENT =======
const HERO_VIDEO = "https://cdn.coverr.co/videos/coverr-creative-studio-9630/1080p.mp4"; // ganti dengan video lo
const AVATAR = "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=640&auto=format&fit=crop"; // foto profil
const FEATURED = [
  {
    title: "Midnight Bloom",
    img: "https://images.unsplash.com/photo-1526318472351-c75fcf070305?q=80&w=1200&auto=format&fit=crop",
    tag: "Illustration",
  },
  {
    title: "Neon City Walk",
    img: "https://images.unsplash.com/photo-1499155286265-79a9dc9c6380?q=80&w=1200&auto=format&fit=crop",
    tag: "Photography",
  },
  {
    title: "Analog Dreams",
    img: "https://images.unsplash.com/photo-1517816428104-797678c7cf0d?q=80&w=1200&auto=format&fit=crop",
    tag: "Album Art",
  },
  {
    title: "Chromatic Waves",
    img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1200&auto=format&fit=crop",
    tag: "3D Render",
  },
  {
    title: "Quiet Morning",
    img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1200&auto=format&fit=crop",
    tag: "Poster",
  },
];

const SERVICES = [
  { title: "Album / Cover Art", desc: "Custom cover art untuk musisi & label.", price: "Mulai $120" },
  { title: "Brand Visual Pack", desc: "Logo, palette, dan brand guideline.", price: "Mulai $350" },
  { title: "Merch Design", desc: "Kaos, tote bag, sticker pack.", price: "Mulai $90" },
];

const SOCIALS = [
  { icon: Instagram, label: "Instagram", href: "https://instagram.com/" },
  { icon: Youtube, label: "YouTube", href: "https://youtube.com/" },
  { icon: Music2, label: "Spotify", href: "https://open.spotify.com/" },
];

// ======= SMALL UTIL COMPONENTS =======
const Container = ({ children }) => (
  <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">{children}</div>
);

const SectionTitle = ({ kicker, title, right }) => (
  <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:mb-12 sm:flex-row sm:items-end">
    <div>
      <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500/10 via-pink-500/10 to-amber-500/10 px-3 py-1 text-xs font-medium text-indigo-400 ring-1 ring-indigo-500/20">
        <Sparkles className="h-3 w-3" />
        <span>{kicker}</span>
      </div>
      <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl">{title}</h2>
    </div>
    {right}
  </div>
);

// ======= NAVBAR =======
const NavBar = () => {
  return (
    <div className="fixed inset-x-0 top-4 z-50">
      <Container>
        <div className="backdrop-blur supports-[backdrop-filter]:bg-white/50 dark:supports-[backdrop-filter]:bg-neutral-950/40 flex items-center justify-between rounded-2xl border border-white/20 bg-white/60 p-2 shadow-lg shadow-black/5 dark:border-white/10 dark:bg-neutral-900/60">
          <a href="#home" className="flex items-center gap-3 px-3 py-2">
            <img src={AVATAR} className="h-8 w-8 rounded-full object-cover" alt="avatar" />
            <span className="text-sm font-semibold">Lind. Art</span>
          </a>
          <nav className="hidden items-center gap-1 sm:flex">
            {[
              { href: "#work", label: "Works" },
              { href: "#about", label: "About" },
              { href: "#services", label: "Services" },
              { href: "#contact", label: "Contact" },
            ].map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-xl px-3 py-2 text-sm font-medium hover:bg-black/5 dark:hover:bg-white/5"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild className="rounded-xl">
              <a href="#contact">
                Let's talk <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
};

// ======= HERO =======
const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 150]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0.4]);

  return (
    <section id="home" className="relative min-h-[92vh] w-full overflow-hidden">
      <motion.video
        style={{ y, opacity }}
        className="absolute inset-0 h-full w-full object-cover"
        src={HERO_VIDEO}
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-white dark:to-neutral-950"></div>

      <Container>
        <div className="relative z-10 flex min-h-[92vh] flex-col items-start justify-end pb-24">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-white backdrop-blur">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              <span className="text-xs">Available for freelance</span>
            </div>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-6xl md:text-7xl">
              Visual Artist &
              <br /> Creative Director
            </h1>
            <p className="mt-4 max-w-xl text-white/80">
              Gue ngerjain illustration, cover art, dan visual buat brand & musisi. Estetika bold, warna berani, vibe dreamy—mirip yang di video referensi lo.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {SOCIALS.map((s) => (
                <Button key={s.label} variant="secondary" className="rounded-xl" asChild>
                  <a href={s.href} target="_blank" rel="noreferrer">
                    <s.icon className="mr-2 h-4 w-4" /> {s.label}
                  </a>
                </Button>
              ))}
              <Button className="rounded-xl" asChild>
                <a href="#work">Explore works</a>
              </Button>
            </div>
          </motion.div>
        </div>
      </Container>

      {/* floating gradient blobs */}
      <div className="pointer-events-none absolute -left-20 top-40 h-64 w-64 animate-pulse rounded-full bg-indigo-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-20 h-72 w-72 animate-pulse rounded-full bg-pink-500/20 blur-3xl" />
    </section>
  );
};

// ======= MARQUEE =======
const Marquee = () => (
  <div className="relative w-full overflow-hidden border-y border-black/5 bg-gradient-to-r from-white to-white/40 py-4 dark:border-white/10 dark:from-neutral-950 dark:to-neutral-900">
    <div className="animate-[scroll_30s_linear_infinite] whitespace-nowrap text-sm opacity-80 [--tw:translateX(0)]">
      {Array.from({ length: 8 }).map((_, i) => (
        <span key={i} className="mx-8 inline-flex items-center gap-3">
          <Badge variant="secondary" className="rounded-full">NEW</Badge>
          <span>Exhibition • Collab • Limited Prints</span>
        </span>
      ))}
    </div>
    <style>{`
      @keyframes scroll { from { transform: translateX(0) } to { transform: translateX(-50%) } }
    `}</style>
  </div>
);

// ======= FEATURED WORK (Masonry-ish grid) =======
const FeaturedWork = () => (
  <section id="work" className="py-16 sm:py-24">
    <Container>
      <SectionTitle kicker="Selected" title="Featured Work" right={<Button asChild variant="outline" className="rounded-xl"><a href="#contact">Request portfolio</a></Button>} />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
        {FEATURED.map((item, idx) => (
          <motion.a
            key={idx}
            href={item.img}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: idx * 0.05 }}
            className="group relative block overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition hover:shadow-xl dark:border-white/10 dark:bg-neutral-900"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <img src={item.img} alt={item.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
              <div className="absolute bottom-3 left-3 flex items-center gap-2">
                <Badge className="rounded-full bg-white/90 text-neutral-800 dark:bg-neutral-800 dark:text-white">{item.tag}</Badge>
              </div>
            </div>
            <div className="flex items-center justify-between p-4">
              <h3 className="text-base font-semibold">{item.title}</h3>
              <ArrowRight className="h-4 w-4 opacity-60" />
            </div>
          </motion.a>
        ))}
      </div>
    </Container>
  </section>
);

// ======= HORIZONTAL REEL =======
const HorizontalReel = () => (
  <section className="relative py-10">
    <Container>
      <div className="overflow-x-auto pb-4">
        <div className="flex min-w-max gap-4">
          {FEATURED.concat(FEATURED).map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="group relative h-64 w-[320px] flex-shrink-0 overflow-hidden rounded-2xl border border-black/5 bg-white dark:border-white/10 dark:bg-neutral-900">
              <img src={item.img} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 text-sm font-medium text-white">{item.title}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </Container>
  </section>
);

// ======= ABOUT =======
const About = () => (
  <section id="about" className="py-16 sm:py-24">
    <Container>
      <SectionTitle kicker="Story" title="About the Artist" />
      <div className="grid items-start gap-8 md:grid-cols-3">
        <div className="md:col-span-2">
          <Card className="rounded-2xl">
            <CardContent className="prose prose-neutral max-w-none dark:prose-invert">
              <p className="pt-6">
                Halo! Gue Lind, visual artist yang suka ngulik color harmony & tekstur analog. Karya gue banyak dipakai untuk cover musik, poster acara, dan branding indie.
              </p>
              <p>
                Tool favorit: Procreate, Photoshop, Blender, After Effects. Workflow hybrid—mulai dari sketsa di kertas, dipindahin digital, kadang gue print, kasih cat, lalu scan lagi biar ada imperfection yang hidup.
              </p>
              <ul>
                <li>Clients: Indie labels, D2C brands, tech startups</li>
                <li>Based in: Yogyakarta • Available worldwide</li>
              </ul>
            </CardContent>
          </Card>
        </div>
        <div className="flex flex-col gap-4">
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Quick Facts</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-black/5 p-3 dark:bg-white/5">
                <div className="opacity-60">Experience</div>
                <div className="font-semibold">6+ yrs</div>
              </div>
              <div className="rounded-xl bg-black/5 p-3 dark:bg-white/5">
                <div className="opacity-60">Projects</div>
                <div className="font-semibold">120+</div>
              </div>
              <div className="rounded-xl bg-black/5 p-3 dark:bg-white/5">
                <div className="opacity-60">Awards</div>
                <div className="font-semibold">3</div>
              </div>
              <div className="rounded-xl bg-black/5 p-3 dark:bg-white/5">
                <div className="opacity-60">Responses</div>
                <div className="font-semibold"><span className="text-emerald-500">~24h</span></div>
              </div>
            </CardContent>
          </Card>
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Contact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex items-center gap-2"><Mail className="h-4 w-4 opacity-60"/><span>hello@lind.art</span></div>
              <div className="flex items-center gap-2"><Phone className="h-4 w-4 opacity-60"/><span>+62 812 3456 7890</span></div>
              <div className="flex items-center gap-2"><MapPin className="h-4 w-4 opacity-60"/><span>Yogyakarta, ID</span></div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Container>
  </section>
);

// ======= SERVICES =======
const Services = () => (
  <section id="services" className="py-16 sm:py-24">
    <Container>
      <SectionTitle kicker="Offerings" title="Services & Rates" />
      <div className="grid gap-5 md:grid-cols-3">
        {SERVICES.map((s, i) => (
          <Card key={i} className="rounded-2xl">
            <CardHeader>
              <CardTitle>{s.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm opacity-80">{s.desc}</p>
              <div className="mt-4 text-sm font-semibold">{s.price}</div>
              <Button className="mt-6 w-full rounded-xl" variant="secondary">Book</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </Container>
  </section>
);

// ======= CONTACT FORM =======
const Contact = () => (
  <section id="contact" className="pb-24 pt-8 sm:pt-12">
    <Container>
      <SectionTitle kicker="Collab?" title="Let's make something cool" />
      <div className="grid gap-8 md:grid-cols-2">
        <Card className="rounded-2xl">
          <CardContent className="space-y-4 pt-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <div className="mb-1 text-xs opacity-60">Name</div>
                <Input placeholder="Nama lo" />
              </div>
              <div>
                <div className="mb-1 text-xs opacity-60">Email</div>
                <Input type="email" placeholder="email@domain.com" />
              </div>
            </div>
            <div>
              <div className="mb-1 text-xs opacity-60">Budget (optional)</div>
              <Input placeholder="e.g. $500 - $1500" />
            </div>
            <div>
              <div className="mb-1 text-xs opacity-60">Project brief</div>
              <Textarea rows={6} placeholder="Ceritain kebutuhan lo secara singkat..." />
            </div>
            <Button className="w-full rounded-xl">Send Inquiry</Button>
          </CardContent>
        </Card>
        <div className="space-y-4">
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Process</CardTitle>
            </CardHeader>
            <CardContent className="text-sm opacity-80">
              <ol className="list-decimal space-y-2 pl-5">
                <li>Brief call / chat</li>
                <li>Concept & moodboard</li>
                <li>Sketch → iteration</li>
                <li>Final delivery (print/web)</li>
              </ol>
            </CardContent>
          </Card>
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>FAQs</CardTitle>
            </CardHeader>
            <CardContent className="text-sm">
              <details className="group">
                <summary className="cursor-pointer select-none py-2 font-medium">How long per project?</summary>
                <div className="opacity-80">1–3 minggu tergantung scope & revisi.</div>
              </details>
              <details className="group">
                <summary className="cursor-pointer select-none py-2 font-medium">File yang diterima?</summary>
                <div className="opacity-80">PNG/JPG, PDF print-ready, source file on request.</div>
              </details>
            </CardContent>
          </Card>
        </div>
      </div>
    </Container>
  </section>
);

// ======= FOOTER =======
const Footer = () => (
  <footer className="border-t border-black/5 py-10 text-sm opacity-80 dark:border-white/10">
    <Container>
      <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
        <div>© {new Date().getFullYear()} Lind. All rights reserved.</div>
        <div className="flex items-center gap-2">
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="rounded-xl px-2 py-1 hover:bg-black/5 dark:hover:bg-white/5">
              <s.icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </Container>
  </footer>
);

// ======= ROOT COMPONENT =======
export default function ArtistPortfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-white dark:from-neutral-950 dark:to-neutral-900 text-neutral-900 dark:text-neutral-100">
      <NavBar />
      <Hero />
      <Marquee />
      <FeaturedWork />
      <HorizontalReel />
      <About />
      <Services />
      <Contact />
      <Footer />
    </div>
  );
}

/* ======= QUICK SETUP NOTES =======
1) Tailwind + shadcn/ui quickstart (Next.js / Vite ok). Di preview canvas ini semua lib sudah tersedia.
2) Ganti HERO_VIDEO dengan URL video referensi lo (atau taro file lokal di /public/hero.mp4 dan pakai "/hero.mp4").
3) Edit data FEATURED, SERVICES, SOCIALS.
4) Opsional: tambah routing (react-router) kalau mau pages terpisah.
5) Untuk form, sambungin ke backend/Email API (mis. Formspree) sesuai kebutuhan.
*/

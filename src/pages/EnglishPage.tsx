import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Building2,
  Globe2,
  Landmark,
  Mail,
  MapPin,
  Network,
  ShieldCheck,
  Users,
} from "lucide-react";
import PageLayout from "@/components/PageLayout";
import SectionTitle from "@/components/SectionTitle";
import FadeIn from "@/components/FadeIn";
import SEO from "@/components/SEO";
import { snapshot as snapshotFallback } from "@/data/snapshot";
import { getSnapshot } from "@/lib/cms";

const workAreas = [
  {
    icon: Landmark,
    title: "Planning and public finance",
    text: "Government priorities, strategic planning, budget efficiency, revenue and results-based management.",
  },
  {
    icon: Network,
    title: "Digital transformation",
    text: "Data, digital services, information systems and innovation applied to municipal public policy.",
  },
  {
    icon: Users,
    title: "Social policy and rights",
    text: "Cross-sector coordination for social assistance, early childhood, inclusion and human rights.",
  },
  {
    icon: Building2,
    title: "Housing and urban development",
    text: "Housing policy, urban planning, public works, licensing and coordination across the city's territories.",
  },
  {
    icon: ShieldCheck,
    title: "Integrity and partnerships",
    text: "Risk management, transparency, internal control, concessions and partnerships with civil society.",
  },
  {
    icon: BarChart3,
    title: "Monitoring and evaluation",
    text: "Indicators, evidence and institutional learning to improve implementation and public value.",
  },
];

const monthNames: Record<string, string> = {
  jan: "Jan", fev: "Feb", mar: "Mar", abr: "Apr", mai: "May", jun: "Jun",
  jul: "Jul", ago: "Aug", set: "Sep", out: "Oct", nov: "Nov", dez: "Dec",
};

const formatReference = (value: string) => {
  const [month, year] = value.split("/");
  return monthNames[month] && year ? `${monthNames[month]} ${year}` : value;
};

const EnglishPage = () => {
  const [snap, setSnap] = useState(snapshotFallback);

  useEffect(() => {
    document.documentElement.lang = "en";
    getSnapshot<typeof snapshotFallback>().then((value) => value && setSnap(value));
    return () => {
      document.documentElement.lang = "pt-BR";
    };
  }, []);

  const stats = [
    { value: snap.total, label: "active analysts" },
    { value: snap.totalOrgaos, label: "municipal agencies" },
    { value: snap.indicadores.lideranca, label: "in leadership positions" },
  ];

  return (
    <PageLayout>
      <SEO
        title="APOGESP — Public Policy and Government Management in São Paulo"
        description="APOGESP is the independent association of Public Policy and Government Management Analysts of the Municipality of São Paulo, Brazil."
        path="/en"
      />

      <section className="relative grain overflow-hidden" style={{ background: "var(--hero-gradient)" }}>
        <div className="container relative z-10 py-28 md:py-40 lg:py-44">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-end">
            <div className="lg:col-span-8">
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="text-[10px] font-sans font-medium tracking-luxury uppercase text-primary-foreground/35 block mb-8"
              >
                APOGESP — São Paulo, Brazil
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-normal text-primary-foreground leading-[1.05] text-balance"
              >
                Public Policy.{" "}
                <em className="italic text-gold-muted">Government Management.</em>{" "}
                State Capacity.
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="mt-8 text-base md:text-lg text-primary-foreground/50 font-light max-w-xl leading-relaxed"
              >
                The independent association of Public Policy and Government Management Analysts (APPGGs) of the Municipality of São Paulo.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.35 }}
                className="mt-10 flex flex-wrap items-center gap-6"
              >
                <Link to="/en/career" className="group inline-flex items-center gap-2 text-sm font-light text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-300">
                  Explore the career <ArrowRight size={14} strokeWidth={1.5} className="group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
                <span className="text-primary-foreground/15">|</span>
                <Link to="/en/results" className="group inline-flex items-center gap-2 text-sm font-light text-primary-foreground/50 hover:text-primary-foreground transition-colors duration-300">
                  View our results <ArrowRight size={14} strokeWidth={1.5} className="group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </motion.div>
            </div>
            <div className="lg:col-span-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="space-y-8 lg:border-l lg:border-primary-foreground/10 lg:pl-10"
              >
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <span className="text-3xl md:text-4xl font-display font-normal text-gold-muted">{stat.value}</span>
                    <span className="block text-[11px] font-light text-primary-foreground/40 mt-1 tracking-wide">{stat.label}</span>
                  </div>
                ))}
                <p className="text-[9px] font-light tracking-luxury uppercase text-primary-foreground/30 pt-2">
                  Reference: {formatReference(snap.mesReferencia)}
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-card">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-5">
            <FadeIn>
              <SectionTitle label="Who we are" title="Technical expertise in service of the public interest" />
            </FadeIn>
          </div>
          <div className="lg:col-span-7 space-y-6 text-sm md:text-base font-light text-text-body leading-relaxed">
            <FadeIn delay={0.1}>
              <p>
                APPGGs form a transversal municipal career dedicated to the design, coordination, implementation, monitoring and evaluation of public policies. Their work connects government priorities to technical teams, public agencies and delivery.
              </p>
              <p className="mt-6">
                APOGESP promotes the professional development and recognition of this career, produces knowledge and documents its contribution to São Paulo. The association is independent from the municipal administration.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24 bg-section-alt">
        <div className="container">
          <FadeIn>
            <SectionTitle
              label="What we do"
              title="Management capacity across public policy"
              subtitle="APPGGs work across agencies and policy areas, supporting complex public challenges throughout the municipal government."
            />
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-luxury-border">
            {workAreas.map((area, index) => (
              <FadeIn key={area.title} delay={index * 0.05} className="h-full">
                <div className="h-full bg-card p-8 md:p-10">
                  <area.icon size={21} strokeWidth={1.4} className="text-gold mb-6" />
                  <h3 className="text-xl font-display font-normal text-foreground leading-tight mb-4">{area.title}</h3>
                  <p className="text-sm font-light text-text-body leading-relaxed">{area.text}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24 bg-card">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <FadeIn>
              <SectionTitle
                label="Comparative knowledge"
                title="Public management careers in Brazil and around the world"
                subtitle="The PPGG Atlas compares public management careers internationally and maps equivalent careers across Brazilian states and municipalities."
              />
              <div className="flex flex-wrap gap-6">
                <Link to="/carreira#atlas-ppgg" className="group inline-flex items-center gap-2 text-sm font-light text-accent hover:text-foreground transition-colors duration-300">
                  Open the Atlas <ArrowRight size={14} strokeWidth={1.5} className="group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
                <Link to="/en/around-the-world" className="group inline-flex items-center gap-2 text-sm font-light text-accent hover:text-foreground transition-colors duration-300">
                  APPGGs around the world <Globe2 size={14} strokeWidth={1.5} />
                </Link>
              </div>
            </FadeIn>
          </div>
          <div className="lg:col-span-5">
            <FadeIn delay={0.15}>
              <div className="border border-luxury-border p-8 md:p-10">
                <Globe2 size={26} strokeWidth={1.2} className="text-gold mb-8" />
                <p className="font-display text-2xl text-foreground leading-snug">Local experience, global dialogue.</p>
                <p className="mt-4 text-sm font-light text-text-body leading-relaxed">
                  Comparative perspectives help identify institutions, responsibilities and career models relevant to public management in São Paulo.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24 bg-section-alt">
        <div className="container">
          <FadeIn>
            <SectionTitle label="Explore" title="Evidence, projects and institutional knowledge" />
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-luxury-border">
            {[
              { title: "The APPGG career", text: "History, responsibilities, legal framework and areas of work.", to: "/en/career" },
              { title: "Our work", text: "Priority themes and Institutional Action Plans across municipal agencies.", to: "/en/work" },
              { title: "Results and case studies", text: "Examples of technical work applied to municipal policies and projects.", to: "/en/results" },
              { title: "Publications and knowledge", text: "Technical notes, research, observatories and reference materials.", to: "/en/knowledge" },
              { title: "Career priorities", text: "Professional recognition, compensation and appointments.", to: "/en/priorities" },
              { title: "About APOGESP", text: "Mission, objectives, governance and institutional independence.", to: "/en/about" },
            ].map((item, index) => (
              <FadeIn key={item.title} delay={index * 0.08} className="h-full">
                <Link to={item.to} className="group block h-full bg-card p-8 md:p-10 hover:bg-card-hover transition-colors duration-300">
                  <ArrowUpRight size={20} strokeWidth={1.4} className="text-gold mb-8 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                  <h3 className="font-display text-xl text-foreground mb-3">{item.title}</h3>
                  <p className="text-sm font-light text-text-body leading-relaxed">{item.text}</p>
                </Link>
              </FadeIn>
            ))}
          </div>
          <p className="mt-6 text-xs font-light text-text-caption">Detailed resources linked from this overview are currently available in Portuguese.</p>
        </div>
      </section>

      <section className="py-20 md:py-24 bg-card border-t border-luxury-border">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <FadeIn>
              <span className="text-[10px] font-medium tracking-luxury uppercase text-text-caption block mb-4">Contact</span>
              <h2 className="text-3xl md:text-4xl font-display font-normal text-text-display leading-tight max-w-2xl">
                Institutional dialogue and cooperation
              </h2>
              <div className="mt-8 flex flex-col sm:flex-row gap-5 text-sm font-light text-text-body">
                <a href="mailto:apogesp@gmail.com" className="inline-flex items-center gap-2 hover:text-foreground transition-colors">
                  <Mail size={15} strokeWidth={1.5} className="text-gold" /> apogesp@gmail.com
                </a>
                <span className="inline-flex items-center gap-2">
                  <MapPin size={15} strokeWidth={1.5} className="text-gold" /> São Paulo — SP, Brazil
                </span>
              </div>
            </FadeIn>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link to="/en/contact" className="group inline-flex items-center gap-2 text-sm font-light text-accent hover:text-foreground transition-colors duration-300">
              Contact APOGESP <ArrowRight size={14} strokeWidth={1.5} className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default EnglishPage;

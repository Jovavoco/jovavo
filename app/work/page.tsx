import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Work | Jovavo",
  description:
    "Explore client websites and self-initiated design concepts by Jovavo, from custom e-commerce platforms to responsive website experiences.",
};

type Project = {
  title: string;
  category: string;
  description: string;
  href: string;
  status: "Live" | "In Development" | "Self-Initiated Concept";
  image: string;
  services: string[];
};

const projects: Project[] = [
  {
    title: "Apexx Biolabs",
    category: "E-commerce · Web design",
    description:
      "A custom online store with customer accounts, promotions, automated workflows and business management tools.",
    href: "/work/apexx-biolabs",
    status: "Live",
    image: "/images/work/apexx-biolabs.png",
    services: ["Web Design", "E-Commerce", "Development"],
  },
  {
    title: "Willow & Tallow",
    category: "E-commerce · Brand experience",
    description:
      "A skincare shopping experience with brand storytelling, straightforward navigation and a cohesive visual identity.",
    href: "/work/willow-and-tallow",
    status: "In Development",
    image: "/images/work/willow-tallow.png",
    services: ["Web Design", "E-Commerce", "Brand Experience"],
  },
];

const concepts: Project[] = [
  {
    title: "Verra",
    category: "Interior design · Web design",
    description:
      "An original website concept exploring editorial layouts and immersive imagery for a modern interior studio.",
    href: "/preview/verra",
    status: "Self-Initiated Concept",
    image: "/images/concepts/verra.png",
    services: ["Web Design", "Art Direction", "Responsive Design"],
  },
  {
    title: "Sorella",
    category: "Restaurant · Hospitality · Web design",
    description:
      "An original restaurant concept combining atmospheric imagery, editorial typography and an engaging dining experience.",
    href: "/preview/sorella",
    status: "Self-Initiated Concept",
    image: "/images/concepts/sorella.png",
    services: ["Web Design", "Art Direction", "Responsive Design"],
  },
];

const statusStyles: Record<Project["status"], string> = {
  Live: "border-[#b4d8cc] bg-[#edf8f3] text-[#225d52]",
  "In Development": "border-[#c9dce9] bg-[#e2f0fa] text-[#315772]",
  "Self-Initiated Concept": "border-[#d9cce9] bg-[#f4f0fa] text-[#65517b]",
};

const container = "mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-16";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315772]";
const primary = "group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-[#315772] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#24445d] " + focus;
const secondary = "group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full border border-[#ccdce4] bg-white/90 px-6 py-3 text-sm font-semibold text-[#17191d] transition-colors hover:border-[#315772] " + focus;

function Arrow() {
  return (
    <ArrowUpRight
      size={16}
      strokeWidth={1.7}
      aria-hidden="true"
      className="shrink-0 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
    />
  );
}

function ProjectCard({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  const isConcept = project.status === "Self-Initiated Concept";

  return (
    <article className="min-w-0">
      <Link
        href={project.href}
        className={`group flex h-full flex-col overflow-hidden rounded-[22px] border border-[#dce7eb] bg-white shadow-[0_8px_28px_rgba(45,65,85,0.05)] transition duration-300 hover:border-[#a8c6d6] hover:shadow-[0_12px_34px_rgba(45,65,85,0.10)] motion-safe:hover:-translate-y-0.5 ${focus}`}
      >
        {/* All four portfolio images are 3:2; fill the frame edge to edge. */}
        <div className="aspect-[3/2] overflow-hidden border-b border-[#e4eaf0] bg-[#e2f0fa]">
          <img
            src={project.image}
            alt={`${project.title} ${isConcept ? "website design concept" : "website project"} by Jovavo`}
            className="block h-full w-full object-cover object-center transition-transform duration-500 motion-safe:group-hover:scale-[1.025]"
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
          />
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-medium text-[#62666d]">{project.category}</p>
            <span className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${statusStyles[project.status]}`}>
              {project.status}
            </span>
          </div>
          <h3 className="mt-2.5 text-[1.65rem] font-semibold leading-tight tracking-[-0.045em] sm:text-[1.85rem]">
            {project.title}
          </h3>
          <p className="mt-2 max-w-xl flex-1 text-sm leading-relaxed text-[#515a65]">
            {project.description}
          </p>

          <ul aria-label="Project services" className="mt-4 flex flex-wrap gap-1.5">
            {project.services.map((service) => (
              <li key={service} className="rounded-md border border-[#dce7eb] bg-[#f7fafc] px-2 py-1 text-[11px] font-medium text-[#515a65]">
                {service}
              </li>
            ))}
          </ul>

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#e4eaf0] pt-3">
            <span className="text-sm font-semibold text-[#315772]">
              {isConcept ? "View Concept" : "View Case Study"}
            </span>
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#e2f0fa] text-[#315772] transition-colors group-hover:bg-[#315772] group-hover:text-white">
              <Arrow />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

export default function WorkPage() {
  return (
    <main className="min-h-screen bg-white font-sans text-[#17191d] antialiased">
      {/* Compact portfolio introduction with the same styling as other pages. */}
      <section className="relative isolate overflow-hidden border-b border-[#dce7eb] bg-[#f8fcfd] pb-8 pt-28 sm:pb-10 sm:pt-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background: "radial-gradient(ellipse at 5% 5%,#e2f0fa 0%,transparent 50%),radial-gradient(ellipse at 95% 15%,#ece2f6 0%,transparent 48%),radial-gradient(ellipse at 65% 100%,#d9eee7 0%,transparent 50%),linear-gradient(145deg,#ffffff,#f7fbfc)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-40 [background-image:linear-gradient(to_right,#31577212_1px,transparent_1px),linear-gradient(to_bottom,#31577212_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent)]"
        />

        <div className={container}>
          <div className="grid items-end gap-5 lg:grid-cols-[1fr_0.85fr] lg:gap-12">
            <h1 className="text-[clamp(2.65rem,5.1vw,4.7rem)] font-semibold leading-[1.02] tracking-[-0.065em]">
              Designed for the brand.
              <span className="block bg-gradient-to-r from-[#315772] via-[#225d52] to-[#65517b] bg-clip-text text-transparent">
                Built for the business.
              </span>
            </h1>

            <div>
              <p className="max-w-lg text-base leading-relaxed text-[#515a65] sm:text-lg">
                Explore the websites, online stores and design concepts we’ve created around different business needs.
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <Link href="/estimate" className={primary}>Get a Free Estimate <Arrow /></Link>
                <Link href="/pricing" className={secondary}>View Pricing <Arrow /></Link>
              </div>
            </div>
          </div>

          <nav aria-label="Portfolio sections" className="mt-7 flex flex-wrap gap-2 border-t border-[#315772]/15 pt-4">
            <a href="#client-projects" className={`rounded-full border border-[#c9dce9] bg-white/80 px-4 py-2 text-sm font-semibold text-[#315772] hover:bg-[#e2f0fa] ${focus}`}>
              Client Projects
            </a>
            <a href="#concept-projects" className={`rounded-full border border-[#d9cce9] bg-white/80 px-4 py-2 text-sm font-semibold text-[#65517b] hover:bg-[#f4f0fa] ${focus}`}>
              Design Concepts
            </a>
          </nav>
        </div>
      </section>

      {/* Client work and concept work share a single card component. */}
      <section id="client-projects" aria-labelledby="client-heading" className="scroll-mt-28 py-9 sm:py-12">
        <div className={container}>
          <header className="mb-5">
            <h2 id="client-heading" className="text-[2rem] font-semibold leading-[1.08] tracking-[-0.05em] sm:text-[2.6rem]">
              Client projects.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#515a65] sm:text-base">
              Websites designed and developed around each business.
            </p>
          </header>

          <div className="grid items-stretch gap-4 md:grid-cols-2 lg:gap-5">
            {projects.map((project, index) => (
              <ProjectCard key={project.title} project={project} priority={index === 0} />
            ))}
          </div>
        </div>
      </section>

      <section id="concept-projects" aria-labelledby="concept-heading" className="scroll-mt-28 border-y border-[#dce7eb] bg-[#f7fafc] py-9 sm:py-12">
        <div className={container}>
          <header className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 id="concept-heading" className="text-[2rem] font-semibold leading-[1.08] tracking-[-0.05em] sm:text-[2.6rem]">
                Design concepts.
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#515a65] sm:text-base">
                Self-initiated projects exploring different industries and visual directions, rather than commissioned client work.
              </p>
            </div>
            <Link href="/services" className={`group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#315772] hover:underline ${focus}`}>
              Explore Our Services <Arrow />
            </Link>
          </header>

          <div className="grid items-stretch gap-4 md:grid-cols-2 lg:gap-5">
            {concepts.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Small next-step row; the larger CTA is in the shared footer. */}
      <section className="py-7 sm:py-10">
        <div className={`${container} flex flex-col justify-between gap-4 sm:flex-row sm:items-center`}>
          <div>
            <h2 className="text-xl font-semibold tracking-tight">Have a project in mind?</h2>
            <p className="mt-1 text-sm leading-relaxed text-[#515a65]">
              Custom websites start at $499. See what fits your business.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/estimate" className={primary}>Get a Free Estimate <Arrow /></Link>
            <Link href="/contact" className={`group inline-flex items-center gap-2 text-sm font-semibold text-[#315772] hover:underline ${focus}`}>
              Contact Us <Arrow />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useLang } from "../../../lib/i18n";
import { Section, SectionHeading } from "../ui/Section";

const WA_HREF =
  "https://wa.me/6282319216326?text=Halo%2C%20saya%20ingin%20konsultasi%20gratis";

// TODO: ganti "#" dengan URL demo asli untuk project yang belum punya link publik.
const projects = [
  { title: "Cipakat Hub", image: "/portopolio/porto1.png", link: "#" },
  { title: "SMP Negeri 3 Lubuk Pakam", image: "/portopolio/smpn.png", link: "https://smpnegeri3lubukpakam.sch.id" },
  { title: "Bengkel Motor Jaya", image: "/portopolio/porto3.png", link: "#" },
  { title: "Silades", image: "/portopolio/porto6.png", link: "#" },
  { title: "SI Pintar", image: "/portopolio/porto4.png", link: "#" },
];

export default function Portfolio() {
  const { t } = useLang();
  const p = t.portfolio;

  return (
    <Section id="portfolio" tone="white" labelledBy={p.headingId} border={false}>
      <SectionHeading id={p.headingId} title={p.title} subtitle={p.subtitle} tone="white" />

      <ul aria-label={p.listLabel} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <li key={project.title}>
            <article className="flex h-full flex-col overflow-hidden rounded-[12px] border border-[#d7e3f0] bg-white">
              <div className="relative aspect-[16/10] border-b border-[#d7e3f0] bg-[#f2f7fb]">
                <Image
                  src={project.image}
                  alt={`Tampilan website ${project.title} — ${p.items[i].category}`}
                  fill
                  sizes="(min-width: 1024px) 340px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-[13px] font-medium text-[#0066b8]">{p.items[i].category}</p>
                <h3 className="mt-2 text-[20px] font-semibold leading-snug text-[#033a68]">{project.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#033a68]/80">{p.items[i].solution}</p>
                {project.link !== "#" && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${p.visitAria}: ${project.title}`}
                    className="mt-4 inline-flex min-h-[44px] items-center gap-2 self-start text-[15px] font-semibold text-[#0066b8] underline underline-offset-4"
                  >
                    {p.visit}
                    <ArrowUpRight size={16} aria-hidden />
                  </a>
                )}
              </div>
            </article>
          </li>
        ))}

        <li className="flex min-h-[240px] flex-col items-start justify-center rounded-[12px] bg-[#033a68] p-6 text-white">
          <h3 className="text-[20px] font-semibold">{p.next.title}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-white/85">{p.next.desc}</p>
          <a
            href={WA_HREF}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={p.next.ctaAria}
            className="mt-6 inline-flex min-h-[48px] items-center justify-center rounded-[8px] bg-white px-6 text-[15px] font-semibold text-[#033a68] hover:bg-[#f2f7fb]"
          >
            {p.next.cta}
          </a>
        </li>
      </ul>
    </Section>
  );
}

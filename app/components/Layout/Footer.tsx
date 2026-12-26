"use client";

import Image from "next/image";
import { Instagram, Mail } from "lucide-react";
import { useLang } from "../../../lib/i18n";

const WA_HREF =
  "https://wa.me/6282319216326?text=Halo%2C%20saya%20ingin%20konsultasi%20gratis%20pembuatan%20website.";

const socials = [
  { icon: Instagram, href: "https://instagram.com/ngodingin.idn", key: "socialInstagram" as const },
  { icon: Mail, href: "mailto:chandra123wj@gmail.com", key: "socialEmail" as const },
];

export default function Footer() {
  const { t } = useLang();
  const f = t.footer;
  const groups = [f.groups.layanan, f.groups.navigasi, f.groups.kontak];

  return (
    <footer aria-label={f.label} className="border-t border-white/15 bg-[#033a68] text-white">
      <div className="mx-auto max-w-[1080px] px-5">
        <div className="grid grid-cols-2 gap-8 py-16 md:grid-cols-[1.5fr_1fr_1fr_1fr] md:gap-10">
          <div className="col-span-2 md:col-span-1">
            <a href="/" aria-label={f.homeLabel} className="inline-flex min-h-[44px] items-center gap-3">
              <Image
                src="/logo/logo.jpeg"
                alt=""
                width={36}
                height={36}
                className="h-9 w-9 rounded-[8px] object-cover"
              />
              <span className="text-[20px] font-bold tracking-[-0.03em] text-white">
                ngodingin<span className="text-white/75">.id</span>
              </span>
            </a>
            <p className="mt-3 max-w-[34ch] text-[15px] leading-relaxed text-white/80">{f.desc}</p>

            <div className="mt-6 flex gap-3">
              {socials.map(({ icon: Icon, href, key }) => (
                <a
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${f[key]} ${f.tabNote}`}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-white/25 text-white hover:bg-white hover:text-[#033a68]"
                >
                  <Icon size={18} aria-hidden />
                </a>
              ))}
            </div>
          </div>

          {groups.map((group) => (
            <nav key={group.heading} aria-label={group.heading}>
              <p className="text-[15px] font-semibold text-white">{group.heading}</p>
              <ul className="mt-3 space-y-1">
                {group.items.map((item) => {
                  const isWa = item.href === "WA";
                  return (
                    <li key={item.label}>
                      <a
                        href={isWa ? WA_HREF : item.href}
                        target={isWa ? "_blank" : undefined}
                        rel={isWa ? "noopener noreferrer" : undefined}
                        className="inline-flex min-h-[44px] items-center text-[15px] text-white/80 hover:text-white"
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          ))}
        </div>

        <p className="border-t border-white/15 py-6 text-center text-[14px] text-white/70">
          &copy; {new Date().getFullYear()} {f.rights}
        </p>
      </div>
    </footer>
  );
}

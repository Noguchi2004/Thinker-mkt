"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { THINKER_CONTACT } from "@/data/thinkerData";
import { ThinkerLogo } from "@/components/shared/ThinkerLogo";
import { MagneticButton } from "@/components/shared/MagneticButton";
import { useThinkerApp } from "@/components/shared/SmoothScrollProvider";
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "@/components/shared/Icons";

export function HomeFooter() {
  const { scrollTo, openPrivacyModal } = useThinkerApp();

  const handleAnchor = (e: React.MouseEvent, target: string) => {
    if (target.startsWith("#")) {
      e.preventDefault();
      scrollTo(target, -72);
    } else if (target === "top") {
      e.preventDefault();
      scrollTo(0, 0);
    }
  };

  return (
    <footer className="relative z-0 lg:sticky lg:bottom-0 w-full bg-[#070B14] text-white overflow-hidden">
      {/* Subtle Architectural Blueprint & Ambient Aura */}
      <div className="pointer-events-none absolute inset-0 bg-blueprint-grid opacity-20" />
      <div
        className="pointer-events-none absolute -top-48 left-1/2 -translate-x-1/2 w-[980px] h-[520px] opacity-35"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(143,166,255,0.4) 0%, rgba(56,189,248,0.12) 45%, rgba(7,11,20,0) 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 pt-20 sm:pt-24 pb-10">
        {/* Monumental Top CTA Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-14 sm:pb-16 border-b border-white/10">
          <div className="max-w-2xl">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#8FA6FF] mb-4">
              PRÓXIMO PASSO · MARKETING IMOBILIÁRIO
            </div>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-[-0.03em] leading-[1.06] text-white">
              Qual imóvel você quer divulgar primeiro?
            </h2>
          </div>

          <MagneticButton
            href={THINKER_CONTACT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            cursorLabel="WHATSAPP"
            className="self-start lg:self-end inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#8FA6FF] hover:bg-[#7B95FF] text-[#080D1A] font-display font-extrabold text-sm sm:text-base shadow-[0_0_40px_rgba(143,166,255,0.35)] transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Falar com a Thinker</span>
            <ArrowUpRight className="w-4 h-4" />
          </MagneticButton>
        </div>

        {/* 4 Exact Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 py-14 border-b border-white/10">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4 space-y-5">
            <ThinkerLogo variant="dark" size="md" />
            <p className="text-sm text-white/65 leading-relaxed max-w-xs">
              Agência especializada em marketing imobiliário em Rio Claro, SP.
            </p>
          </div>

          {/* Column 2: NAVEGAÇÃO */}
          <div className="lg:col-span-2">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#8FA6FF] mb-4">
              NAVEGAÇÃO
            </h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>
                <a
                  href="#"
                  onClick={(e) => handleAnchor(e, "top")}
                  className="hover:text-white transition-colors"
                >
                  Início
                </a>
              </li>
              <li>
                <a
                  href="#servicos"
                  onClick={(e) => handleAnchor(e, "#servicos")}
                  className="hover:text-white transition-colors"
                >
                  Serviços
                </a>
              </li>
              <li>
                <a
                  href="#depoimentos"
                  onClick={(e) => handleAnchor(e, "#depoimentos")}
                  className="hover:text-white transition-colors"
                >
                  Depoimentos
                </a>
              </li>
              <li>
                <a
                  href="#bastidores"
                  onClick={(e) => handleAnchor(e, "#bastidores")}
                  className="hover:text-white transition-colors"
                >
                  Bastidores
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  onClick={(e) => handleAnchor(e, "#faq")}
                  className="hover:text-white transition-colors"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: SOLUÇÕES */}
          <div className="lg:col-span-3">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#8FA6FF] mb-4">
              SOLUÇÕES
            </h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>
                <a
                  href="#servicos"
                  onClick={(e) => handleAnchor(e, "#servicos")}
                  className="hover:text-white transition-colors"
                >
                  Social Media
                </a>
              </li>
              <li>
                <Link
                  href="/videos-com-ia"
                  data-cursor="CRIAR COM IA"
                  className="inline-flex items-center gap-1.5 text-[#38BDF8] hover:text-white font-medium transition-colors"
                >
                  <span>Vídeos com IA</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
              <li>
                <a
                  href="#servicos"
                  onClick={(e) => handleAnchor(e, "#servicos")}
                  className="hover:text-white transition-colors"
                >
                  Fotografia e Drone
                </a>
              </li>
              <li>
                <a
                  href="#servicos"
                  onClick={(e) => handleAnchor(e, "#servicos")}
                  className="hover:text-white transition-colors"
                >
                  Tráfego Pago
                </a>
              </li>
              <li>
                <a
                  href="#servicos"
                  onClick={(e) => handleAnchor(e, "#servicos")}
                  className="hover:text-white transition-colors"
                >
                  Treinamento Comercial
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: CONTATO */}
          <div className="lg:col-span-3">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#8FA6FF] mb-4">
              CONTATO
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75 mb-5">
              <li>
                <a
                  href={THINKER_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#8FA6FF] transition-colors font-medium"
                >
                  {THINKER_CONTACT.whatsappFormatted}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${THINKER_CONTACT.email}`}
                  className="hover:text-[#8FA6FF] transition-colors"
                >
                  {THINKER_CONTACT.email}
                </a>
              </li>
            </ul>

            <div className="flex items-center gap-2.5">
              {[
                { label: "Instagram", href: THINKER_CONTACT.socials.instagram, Icon: InstagramIcon },
                { label: "TikTok", href: THINKER_CONTACT.socials.tiktok, Icon: TikTokIcon },
                { label: "Facebook", href: THINKER_CONTACT.socials.facebook, Icon: FacebookIcon },
              ].map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Thinker Marketing no ${label}`}
                  className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#8FA6FF] text-white/75 hover:text-[#080D1A] border border-white/10 flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Base Legal Line */}
        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/45 font-mono-tech">
          <div>
            {THINKER_CONTACT.legalName} · CNPJ {THINKER_CONTACT.cnpj}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span>© {THINKER_CONTACT.copyrightYear} Thinker Marketing.</span>
            <span>·</span>
            <button
              type="button"
              onClick={openPrivacyModal}
              className="text-white/65 hover:text-[#8FA6FF] underline underline-offset-4 transition-colors"
            >
              Política de Privacidade
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

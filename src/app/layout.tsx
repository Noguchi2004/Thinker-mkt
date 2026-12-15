import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/shared/SmoothScrollProvider";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Thinker Marketing | Marketing Imobiliário em Rio Claro, SP",
  description:
    "A Thinker produz vídeos, cria campanhas e acompanha o atendimento da sua equipe para que mais conversas no WhatsApp virem visitas aos imóveis. Conheça também nossos Vídeos com IA.",
  keywords: [
    "marketing imobiliário",
    "Rio Claro SP",
    "agência de marketing imobiliário",
    "vídeos com IA",
    "audiovisual imobiliário",
    "tráfego pago para imobiliárias",
    "Thinker Marketing",
  ],
  openGraph: {
    title: "Thinker Marketing | Do anúncio à visita. Da visita à venda.",
    description:
      "Agência especializada em marketing imobiliário em Rio Claro, SP. Conteúdo, audiovisual, tráfego pago, acompanhamento comercial e Vídeos com IA.",
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#080D1A",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${plusJakartaSans.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased bg-[#080D1A] text-[#F5F6FA] selection:bg-[#8FA6FF]/30 selection:text-white">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}

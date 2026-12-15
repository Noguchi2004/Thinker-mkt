# Thinker Marketing — Site Institucional & Vídeos com IA

Site institucional da **Thinker Marketing** (`thinkermkt.com.br`), agência especializada em **Marketing Imobiliário em Rio Claro, SP**, construído com foco em performance, engenharia visual e animações interativas prontas para deploy na Vercel.

## Rotas

- **`/`** — Home (Marketing Imobiliário): Hero com maquete arquitetônica 3D interativa, marquee cinético de clientes, metodologia com Portal Expansion, 4 pilares de serviços em scroll horizontal travado no desktop (e abas fluidas no mobile), teaser de Vídeos com IA, Bastidores com cards 3D + spotlight, diagnóstico interativo em 4 etapas, depoimentos Google 5 estrelas, FAQ e Sticky Curtain Footer.
- **`/videos-com-ia`** — Landing page dedicada para Vídeos com IA: Hero com cena 9:16 em WebGL + timeline/waveform animada, barra de 3 etapas, soluções interativas com preview acompanhando o cursor, processo em 4 passos com banner gradiente shimmer, FAQ numerado, Sticky Curtain Footer e modais interativos (**Montar meu vídeo** e **Portfólio IA**).

## Stack

- **Next.js (App Router)** + **TypeScript** + **Tailwind CSS**
- **Three.js / React Three Fiber / Drei** (`dpr={[1, 1.5]}`, iluminação 100% procedural sem HDR externo)
- **GSAP + ScrollTrigger** (com `gsap.context()` e cleanup completo)
- **Lenis** (smooth scroll sincronizado com `gsap.ticker` e `ScrollTrigger.refresh()` na troca de rotas)
- **Framer Motion** & **Lucide React**
- **Google Fonts (`next/font/google`):** `Plus Jakarta Sans`, `Inter` e `JetBrains Mono`

## Desenvolvimento Local

```bash
npm install
npm run dev
```

Build de produção (Vercel):

```bash
npm run build
npm run start
```

## Personalização de Mídia e Conteúdo

- **Conteúdo centralizado:** edite textos, links, depoimentos, FAQs e produções em [`src/data/thinkerData.ts`](src/data/thinkerData.ts).
- **Logo oficial:** o componente SVG em [`src/components/shared/ThinkerLogo.tsx`](src/components/shared/ThinkerLogo.tsx) possui comentários indicando onde substituir por uma imagem em `/public`.
- **Vídeos reais:** os players de Showreel ([`src/components/home/ShowreelModal.tsx`](src/components/home/ShowreelModal.tsx)) e Portfólio IA ([`src/components/videos-ia/IaPortfolioModal.tsx`](src/components/videos-ia/IaPortfolioModal.tsx)) trazem comentários indicando onde inserir arquivos `<video>` hospedados em `/public/videos/`.

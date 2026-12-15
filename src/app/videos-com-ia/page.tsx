import React from "react";
import type { Metadata } from "next";
import { VideosIaPageClient } from "@/components/videos-ia/VideosIaPageClient";

export const metadata: Metadata = {
  title: "Vídeos com IA | Thinker Marketing — Rio Claro, SP",
  description:
    "Ideias que pareciam impossíveis, agora ganham movimento. Criamos vídeos com Inteligência Artificial para transformar produtos, empreendimentos e campanhas em cenas marcantes.",
};

export default function VideosComIaPage() {
  return <VideosIaPageClient />;
}

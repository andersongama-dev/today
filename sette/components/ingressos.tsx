"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import IngressoCard from "./card";

type Ingresso = {
  titulo: string;
  preco: string;
  descricao?: string;
  status?: string;
  link?: string;
};

const ingressos: Ingresso[] = [
  {
    titulo: "PASSAPORTE 4 DIAS · 1º LOTE",
    preco: "R$ 590",
    status: "ESGOTADO",
  },
  {
    titulo: "PASSAPORTE 4 DIAS · 2º LOTE · DESTAQUE",
    preco: "R$ 690",
    descricao: "Pulseira com reentrada + camping incluso",
    link: "https://exemplo.com/ingressos?evento=sette-2026&ingresso=passaporte&lote=2",
  },
  {
    titulo: "PASSAPORTE 4 DIAS · 3º LOTE",
    preco: "R$ 790",
    status: "EM BREVE",
    link: "#form",
  },
  {
    titulo: "DAY PASS 31/12 · VIRADA",
    preco: "R$ 390",
    status: "LOTE ÚNICO",
    link: "https://exemplo.com/ingressos?evento=sette-2026&ingresso=day-pass&lote=virada",
  },
  {
    titulo: "CAMAROTE REPRESA",
    preco: "R$ 1.490",
    status: "ÚLTIMAS UNIDADES",
    link: "https://exemplo.com/ingressos?evento=sette-2026&ingresso=camarote&lote=unico",
  },
];

function IngressoCardAnimado({
  ingresso,
  index,
  atual,
}: {
  ingresso: Ingresso;
  index: number;
  atual: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.95", "start 0.5"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [90, 0]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const rotate = useTransform(
    scrollYProgress,
    [0, 1],
    [index % 2 === 0 ? 5 : -5, 0],
  );

  return (
    <motion.div
      ref={ref}
      style={{
        y,
        opacity,
        rotate,
      }}
      className="min-w-0"
    >
      <IngressoCard ingresso={ingresso} index={index} atual={atual} />
    </motion.div>
  );
}

export default function Ingressos() {
  const atual = 1;
  const tituloRef = useRef<HTMLHeadingElement>(null);

  const { scrollYProgress } = useScroll({
    target: tituloRef,
    offset: ["start 0.95", "start 0.55"],
  });

  const titleX = useTransform(scrollYProgress, [0, 1], [-70, 0]);
  const titleOpacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="ingressos" className="w-full">
      <article className="max-w-360 w-full mx-auto px-6 py-20 sm:py-28 lg:py-32">
        <div className="w-full flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-end">
          <motion.h2
            ref={tituloRef}
            style={{
              x: titleX,
              opacity: titleOpacity,
            }}
            className="text-5xl sm:text-7xl lg:text-8xl xl:text-9xl text-nevoa font-black leading-none"
          >
            INGRESSOS
          </motion.h2>

          <p className="text-sm sm:text-base text-nevoa/50 font-bold tracking-wide">
            Meia-entrada com documento na{" "}
            <span className="sm:block">entrada, conforme a lei.</span>
          </p>
        </div>

        <div className="mt-10 sm:mt-14 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4 sm:gap-0 sm:border-y-2 md:border-r-2 sm:border-l-2 border-nevoa">
          {ingressos.map((ingresso, index) => (
            <IngressoCardAnimado
              key={ingresso.titulo}
              ingresso={ingresso}
              index={index}
              atual={atual}
            />
          ))}
        </div>
      </article>

      <div className="max-w-360 mx-auto px-6">
        <div className="border-b-2 border-nevoa" />
      </div>
    </section>
  );
}

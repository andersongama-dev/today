"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const informacoes = [
  {
    titulo: "TRANSFER",
    descricao:
      "Da estação Santo Amaro do metrô, de hora em hora, durante todo o evento.",
  },
  {
    titulo: "REENTRADA",
    descricao: "A pulseira do passaporte libera reentrada nos 4 dias.",
  },
  {
    titulo: "CAMPING",
    descricao: "Incluso no passaporte. Barraca por conta de cada um.",
  },
  {
    titulo: "BEBIDA E COMIDA",
    descricao: "Não é permitido entrar com bebida. Bares e food trucks 24h.",
  },
  {
    titulo: "HORÁRIOS",
    descricao: "Portões 30/12 às 12h. Encerramento 02/01 às 17h.",
  },
  {
    titulo: "18 ANOS + MEIA",
    descricao: "Classificação 18. Meia-entrada com documento, conforme a lei.",
  },
];

function InfoCard({ info }: { info: (typeof informacoes)[number] }) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "start 0.45"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.85, 1]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [12, 0]);
  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ["inset(0 0 100% 0)", "inset(0 0 0% 0)"],
  );

  return (
    <div
      ref={ref}
      className="border-r-2 border-b-2 border-ouro min-w-0"
      style={{ perspective: "1000px" }}
    >
      <motion.div
        style={{
          scale,
          rotateX,
          clipPath,
          transformOrigin: "bottom",
        }}
        className="px-6 py-10 sm:py-12 flex flex-col gap-5"
      >
        <h3 className="font-(family-name:--font-asimovian) text-ouro text-3xl sm:text-4xl leading-none uppercase">
          {info.titulo}
        </h3>

        <p className="text-nevoa/70 text-sm sm:text-base font-light leading-relaxed">
          {info.descricao}
        </p>
      </motion.div>
    </div>
  );
}

export default function Info() {
  const tituloRef = useRef<HTMLHeadingElement>(null);

  const { scrollYProgress } = useScroll({
    target: tituloRef,
    offset: ["start 0.95", "start 0.55"],
  });

  const titleScale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const titleX = useTransform(scrollYProgress, [0, 1], [-40, 0]);

  return (
    <section className="w-full mt-20 md:mt-32 bg-noite" id="info">
      <article className="max-w-360 w-full mx-auto px-6">
        <motion.h2
          ref={tituloRef}
          style={{
            scale: titleScale,
            x: titleX,
          }}
          className="font-(family-name:--font-asimovian) text-5xl sm:text-7xl lg:text-8xl xl:text-9xl text-ouro leading-none origin-left uppercase"
        >
          INFO
        </motion.h2>
      </article>

      <article className="max-w-360 w-full mx-auto px-6 mt-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t-2 border-l-2 border-ouro">
          {informacoes.map((info) => (
            <InfoCard key={info.titulo} info={info} />
          ))}
        </div>
      </article>
    </section>
  );
}

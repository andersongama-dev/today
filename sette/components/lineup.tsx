"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const destaques = [
  "ABSOLEM",
  "ANNA",
  "ASHER SWISSA",
  "BASKHAR",
  "BLAZY",
  "BREEZE",
  "EDI BITTAR",
  "FREEDOM FIGHTERS",
  "HI PROFILE",
  "ILLUSIONIZE (PSY SET)",
  "KALFMAN",
  "MAJOR 7",
  "MARAMBA",
  "MYSTIC",
  "LOGICA (BASKHAR)",
  "MORTEN GRANÁU",
  "NORTHERN LIGHTS",
  "OMIKI SIDE B",
  "PANDORA SIDE B",
  "RUBACK",
  "SENSIENT",
  "SILVER PANDA",
  "TAO ANDRA",
  "VEGAS",
  "VERMONT",
  "VICTOR RUIZ B2B ALEX STEIN",
  "X-NOISE",
];

const artistas = [
  "Alex Stein",
  "Anna b2b Freedom Fighters",
  "Astrix",
  "Becker",
  "(B)ecker",
  "Berg",
  "Blazy Side B",
  "D-Marco",
  "Fernanda Pistelli",
  "Goodtimes Illusionize",
  "Killatak",
  "Malan",
  "Marco Lys",
  "Mitsunari",
  "Moonclipse (Astrix)",
  "Nomoretax",
  "Omiki",
  "Pandora",
  "Psynomia",
  "Ryanosaurus",
  "Sesto Sento",
  "Skazi",
  "Touch Art",
  "Vegas Side B",
  "Victor Ruiz",
  "Wega",
];

function ArtistaDestaque({ artista }: { artista: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.95", "start 0.45"],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0.15, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [45, 0]);
  const blur = useTransform(scrollYProgress, [0, 1], [6, 0]);

  const filter = useTransform(blur, (value) => `blur(${value}px)`);

  return (
    <motion.h3
      ref={ref}
      style={{
        opacity,
        y,
        filter,
      }}
      className="font-(family-name:--font-asimovian) text-4xl sm:text-6xl lg:text-7xl xl:text-7xl text-nevoa leading-none uppercase"
    >
      {artista}
    </motion.h3>
  );
}

export default function Lineup() {
  const artistasRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: artistasRef,
    offset: ["start 0.9", "start 0.5"],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [30, 0]);

  return (
    <section id="line-up" className="w-full mt-20 md:mt-32 bg-noite">
      <article className="max-w-360 w-full mx-auto px-6">
        <h2 className="font-(family-name:--font-asimovian) text-5xl sm:text-7xl lg:text-8xl xl:text-9xl text-ouro leading-none uppercase">
          LINE-UP
        </h2>
      </article>

      <article className="max-w-360 w-full mx-auto px-6 border-b-2 border-ouro">
        <div className="border-b border-ouro/50 py-8 flex flex-col gap-4">
          {destaques.map((artista) => (
            <ArtistaDestaque key={artista} artista={artista} />
          ))}
        </div>

        <motion.div ref={artistasRef} style={{ opacity, y }} className="py-8">
          <p className="font-medium text-sm sm:text-base text-nevoa/60 leading-relaxed tracking-wide">
            {artistas.map((artista, index) => (
              <span key={artista}>
                {artista}
                {index !== artistas.length - 1 && (
                  <span className="text-ouro px-1">·</span>
                )}
              </span>
            ))}
          </p>
        </motion.div>
      </article>
    </section>
  );
}

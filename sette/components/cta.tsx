"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Cta() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.85, 1]);

  const titleY = useTransform(scrollYProgress, [0, 1], [60, 0]);
  const titleOpacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const buttonsY = useTransform(scrollYProgress, [0, 1], [40, 0]);
  const buttonsOpacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="cta" ref={sectionRef} className="w-full mt-20 md:mt-32">
      <motion.article
        style={{ scale }}
        className="max-w-360 w-full mx-auto px-6 bg-mata border-y-2 border-ouro min-h-[50dvh] py-16 md:py-20 flex flex-col justify-center items-center text-center gap-8 overflow-hidden"
      >
        <motion.h2
          style={{
            y: titleY,
            opacity: titleOpacity,
          }}
          className="font-(family-name:--font-asimovian) text-5xl sm:text-6xl md:text-7xl xl:text-8xl leading-none text-ouro uppercase"
        >
          77 HORAS. SEU <span className="block">LUGAR.</span>
        </motion.h2>

        <motion.div
          style={{
            y: buttonsY,
            opacity: buttonsOpacity,
          }}
          className="w-full sm:w-auto flex flex-col sm:flex-row gap-4 sm:gap-8 font-medium tracking-widest"
        >
          <a
            href="#ingressos"
            className="w-full sm:w-auto py-4 bg-ouro text-noite px-8 sm:px-12 cursor-pointer border-2 border-ouro transition-all duration-300 hover:bg-transparent hover:text-ouro active:scale-95"
          >
            COMPRAR INGRESSO
          </a>

          <a
            href="#form"
            className="w-full sm:w-auto py-4 text-ouro px-8 sm:px-12 border-2 border-ouro cursor-pointer transition-all duration-300 hover:bg-ouro hover:text-noite active:scale-95"
          >
            AVISE-ME
          </a>
        </motion.div>
      </motion.article>
    </section>
  );
}

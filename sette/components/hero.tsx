"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaixaEvento } from "./faixaEvento";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut" as const,
    },
  },
};

const titleVariants = {
  hidden: {
    opacity: 0,
    scale: 0.85,
    y: 20,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

export default function Hero() {
  return (
    <section className="w-full">
      <article className="w-full">
        <div className="max-w-360 w-full mx-auto px-6 flex flex-col md:flex-row justify-between min-h-auto md:h-200">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="border-r-0 md:border-r-2 border-b-2 md:border-b-0 border-nevoa w-full md:w-[60%] flex flex-col justify-center gap-4 pr-0 md:pr-8 py-12 md:py-0"
          >
            <motion.p
              variants={itemVariants}
              className="text-nevoa/50 font-semibold tracking-widest"
            >
              DM7 APRESENTA 18+
            </motion.p>

            <motion.h1
              variants={titleVariants}
              className="w-full text-[clamp(6rem,18vw,17rem)] md:text-[clamp(10rem,18vw,17rem)] leading-[0.7] text-nevoa font-black tracking-[-0.11em] whitespace-nowrap origin-left"
            >
              SE
              <span className="inline-block ml-[0.02em]">
                T<span className="relative left-[-0.02em]">T</span>
              </span>
              E
            </motion.h1>

            <motion.h3
              variants={itemVariants}
              className="text-3xl sm:text-4xl md:text-5xl text-nevoa"
            >
              77 HORAS DE MÚSICA
            </motion.h3>

            <motion.h5
              variants={itemVariants}
              className="text-nevoa/80 font-bold text-sm sm:text-base"
            >
              30.12.2026 → 02.01.2027 · REPRESA DE GUARAPIRANGA, SP
            </motion.h5>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row flex-wrap gap-4 mt-4"
            >
              <a
                href="https://exemplo.com/ingressos?evento=sette-2026&ingresso=passaporte&lote=2"
                className="text-center text-noite bg-nevoa py-4 px-6 font-bold cursor-pointer hover:bg-transparent hover:text-nevoa border-2 border-nevoa transition-colors duration-300 active:scale-95"
              >
                COMPRAR · 2º LOTE R$ 690
              </a>

              <a
                href="#form"
                className="text-center text-nevoa bg-noite py-4 px-6 font-bold cursor-pointer border-2 border-nevoa hover:bg-nevoa hover:text-noite transition-colors duration-300 active:scale-95"
              >
                AVISE-ME DO PRÓXIMO LOTE
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ clipPath: "inset(0 100% 0 0)" }}
            animate={{ clipPath: "inset(0 0% 0 0)" }}
            transition={{
              duration: 1.4,
              ease: [0.76, 0, 0.24, 1],
              delay: 0.3,
            }}
            className="w-full md:w-[40%] h-80 sm:h-100 md:h-auto relative overflow-hidden"
          >
            <motion.div
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              transition={{
                duration: 2,
                ease: "easeOut",
                delay: 0.3,
              }}
              className="absolute inset-0"
            >
              <Image
                src="/lotus.jpg"
                alt="SETTE — experiência musical"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover object-center"
              />
            </motion.div>
          </motion.div>
        </div>
      </article>

      <article className="w-full">
        <FaixaEvento />
      </article>
    </section>
  );
}

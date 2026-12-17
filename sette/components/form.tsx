"use client";

import { useState, useRef, FormEvent } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Form() {
  const [enviado, setEnviado] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.85", "center center"],
  });

  const leftX = useTransform(scrollYProgress, [0, 1], [-100, 0]);
  const rightX = useTransform(scrollYProgress, [0, 1], [100, 0]);

  const leftOpacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const rightOpacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setEnviado(true);
    event.currentTarget.reset();
  }

  return (
    <section ref={sectionRef} className="w-full mt-20 md:mt-32" id="form">
      <article className="max-w-360 w-full mx-auto px-6">
        <div className="relative grid grid-cols-1 md:grid-cols-2 border-t-2 border-ouro">
          <motion.div
            style={{
              x: leftX,
              opacity: leftOpacity,
            }}
            className="flex flex-col gap-6 py-12 md:pr-8 md:border-r border-ouro"
          >
            <h2 className="font-(family-name:--font-asimovian) text-5xl sm:text-7xl lg:text-8xl text-ouro leading-none uppercase">
              NÃO FICA DE FORA DO 3º LOTE
            </h2>

            <p className="text-nevoa/70 text-base sm:text-lg font-light">
              Deixe seu contato e saiba antes de todo mundo quando o próximo
              lote abrir.
            </p>
          </motion.div>

          <motion.div
            style={{
              x: rightX,
              opacity: rightOpacity,
            }}
            className="flex flex-col py-12 md:p-8 lg:p-12 md:border-l border-ouro"
          >
            {enviado ? (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-col justify-center items-center text-center gap-6 text-nevoa w-full h-full"
              >
                <h3 className="font-(family-name:--font-asimovian) text-3xl sm:text-4xl text-ouro">
                  CADASTRO RECEBIDO!
                </h3>

                <p className="font-light text-nevoa/70">
                  Você receberá novidades sobre a abertura do próximo lote.
                </p>

                <button
                  type="button"
                  onClick={() => setEnviado(false)}
                  className="w-full border-2 border-ouro text-ouro py-4 font-medium tracking-widest hover:bg-ouro hover:text-noite transition-colors duration-300 cursor-pointer active:scale-95"
                >
                  VOLTAR
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="w-full flex flex-col gap-8"
              >
                <div className="text-nevoa flex flex-col gap-3">
                  <label
                    htmlFor="nome"
                    className="text-sm font-medium tracking-widest"
                  >
                    NOME
                  </label>

                  <input
                    id="nome"
                    name="nome"
                    type="text"
                    placeholder="Seu nome"
                    required
                    autoComplete="name"
                    className="border-2 border-ouro/50 py-4 px-6 bg-transparent text-nevoa placeholder:text-nevoa/40 focus:outline-none focus:border-ouro transition-colors duration-300"
                  />
                </div>

                <div className="text-nevoa flex flex-col gap-3">
                  <label
                    htmlFor="email"
                    className="text-sm font-medium tracking-widest"
                  >
                    E-MAIL
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="seu@email.com"
                    required
                    autoComplete="email"
                    className="border-2 border-ouro/50 py-4 px-6 bg-transparent text-nevoa placeholder:text-nevoa/40 focus:outline-none focus:border-ouro transition-colors duration-300"
                  />
                </div>

                <button
                  type="submit"
                  className="border-2 border-ouro bg-ouro text-noite hover:bg-transparent hover:text-ouro font-semibold tracking-widest py-4 cursor-pointer transition-all duration-300 active:scale-95"
                >
                  QUERO SABER PRIMEIRO
                </button>
              </form>
            )}
          </motion.div>

          <motion.div
            style={{ scaleX: lineScale }}
            className="absolute bottom-0 left-0 w-full h-0.5 bg-ouro origin-left"
          />
        </div>
      </article>
    </section>
  );
}

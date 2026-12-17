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
        <div className="relative grid grid-cols-1 md:grid-cols-2 border-t-2 border-nevoa">
          <motion.div
            style={{
              x: leftX,
              opacity: leftOpacity,
            }}
            className="flex flex-col gap-4 py-12 md:pr-8 md:border-r border-nevoa"
          >
            <h2 className="text-5xl sm:text-7xl lg:text-8xl xl:text-8xl text-nevoa font-black leading-none">
              NÃO FICA DE FORA DO 3º LOTE
            </h2>

            <p className="text-nevoa/50 font-bold">
              Deixe seu contato e saiba antes de todo mundo quando o próximo
              lote abrir.
            </p>
          </motion.div>

          <motion.div
            style={{
              x: rightX,
              opacity: rightOpacity,
            }}
            className="flex flex-col py-12 md:p-8 lg:p-12 md:border-l border-nevoa"
          >
            {enviado ? (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-col justify-center items-center text-center gap-4 text-nevoa w-full h-full"
              >
                <h3 className="text-3xl font-black">CADASTRO RECEBIDO!</h3>

                <p className="font-bold text-nevoa/50">
                  Você receberá novidades sobre a abertura do próximo lote.
                </p>

                <button
                  type="button"
                  onClick={() => setEnviado(false)}
                  className="w-full border-2 border-nevoa py-4 font-bold hover:bg-nevoa hover:text-noite transition-colors duration-300 cursor-pointer active:scale-95"
                >
                  VOLTAR
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="w-full flex flex-col gap-8"
              >
                <div className="text-nevoa font-bold flex flex-col gap-4">
                  <label htmlFor="nome">NOME</label>

                  <input
                    id="nome"
                    name="nome"
                    type="text"
                    placeholder="Seu nome"
                    required
                    autoComplete="name"
                    className="border-2 border-nevoa py-4 px-6 bg-transparent text-nevoa placeholder:text-nevoa/40 focus:outline-none focus:border-nevoa/50 transition-colors duration-300"
                  />
                </div>

                <div className="text-nevoa font-bold flex flex-col gap-4">
                  <label htmlFor="email">E-MAIL</label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="seu@email.com"
                    required
                    autoComplete="email"
                    className="border-2 border-nevoa py-4 px-6 bg-transparent text-nevoa placeholder:text-nevoa/40 focus:outline-none focus:border-nevoa/50 transition-colors duration-300"
                  />
                </div>

                <button
                  type="submit"
                  className="border-2 border-nevoa bg-nevoa text-noite hover:bg-transparent hover:text-nevoa font-bold py-4 cursor-pointer transition-all duration-300 active:scale-95"
                >
                  QUERO SABER PRIMEIRO
                </button>
              </form>
            )}
          </motion.div>

          <motion.div
            style={{ scaleX: lineScale }}
            className="absolute bottom-0 left-0 w-full h-0.5 bg-nevoa origin-left"
          />
        </div>
      </article>
    </section>
  );
}

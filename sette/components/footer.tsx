import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full py-8 md:my-8 bg-noite border-t border-ouro/50">
      <article className="max-w-360 w-full mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-6">
        <Image
          src="/logo-sette.png"
          alt="Logo SE77E"
          width={150}
          height={44}
          className="h-4 sm:h-5 w-auto object-contain"
        />

        <a
          href="#"
          target="_blank"
          rel="noopener noreferrer"
          className="text-nevoa/60 hover:text-ouro transition-colors text-sm font-medium tracking-widest cursor-pointer"
        >
          INSTAGRAM
        </a>

        <p className="text-nevoa/50 text-xs sm:text-sm text-center sm:text-right tracking-wide">
          18+ · REPRESA DE GUARAPIRANGA, SP
        </p>
      </article>
    </footer>
  );
}

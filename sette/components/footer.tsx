import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full py-8 md:my-8">
      <article className="max-w-360 w-full mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-6">
        <Image
          src="/logo-sette.png"
          alt="Logo SETTE"
          width={150}
          height={44}
          className="h-4 sm:h-5 w-auto object-contain"
        />

        <a
          href="#"
          target="_blank"
          rel="noopener noreferrer"
          className="text-(--color-nevoa)/50 hover:text-(--color-nevoa) transition-colors font-bold cursor-pointer"
        >
          INSTAGRAM
        </a>

        <p className="text-(--color-nevoa)/50 text-sm text-center sm:text-right">
          18+ · Represa de Guarapiranga, SP
        </p>
      </article>
    </footer>
  );
}

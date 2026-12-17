import Image from "next/image";

export default function Header() {
  const NAV_LINKS = [
    { label: "Line-UP", href: "#line-up" },
    { label: "Ingressos", href: "#ingressos" },
    { label: "Info", href: "#info" },
  ];

  return (
    <header className="bg-noite w-full py-4 sm:py-6 border-b-2 border-nevoa">
      <div className="max-w-7xl w-full mx-auto px-6 flex justify-between items-center gap-4">
        <a href="#" className="shrink-0">
          <Image
            src="/logo-sette.png"
            alt="Logo SETTE"
            width={150}
            height={44}
            className="h-6 sm:h-8 lg:h-10 w-auto object-contain"
          />
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-6 lg:gap-8"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-nevoa/50 font-bold hover:text-nevoa transition-colors duration-300"
            >
              {item.label.toUpperCase()}
            </a>
          ))}
        </nav>

        <a
          href="#ingressos"
          className="shrink-0 text-xs sm:text-sm lg:text-base text-noite bg-nevoa py-3 px-4 sm:px-6 font-bold hover:bg-transparent hover:text-nevoa border-2 border-nevoa transition-all duration-300 active:scale-95"
        >
          COMPRAR INGRESSO
        </a>
      </div>
    </header>
  );
}

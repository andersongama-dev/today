import Marquee from "react-fast-marquee";

export function FaixaEvento() {
  return (
    <article className="w-full bg-mata text-nevoa py-6 md:py-8 overflow-hidden select-none border-y-2 border-ouro">
      <Marquee autoFill speed={60} pauseOnHover={false}>
        <div className="flex items-center gap-6 mx-4 text-sm sm:text-base md:text-lg font-medium tracking-[0.14em] uppercase">
          <span>77 HORAS DE MÚSICA</span>
          <span className="text-ouro text-xl">◇</span>
          <span>4 DIAS DE FESTIVAL</span>
          <span className="text-ouro text-xl">◇</span>
          <span>REPRESA DE GUARAPIRANGA</span>
          <span className="text-ouro text-xl">◇</span>
          <span>30.12.2026 → 02.01.2027</span>
          <span className="text-ouro text-xl">◇</span>
          <span>RÉVEILLON</span>
          <span className="text-ouro text-xl">◇</span>
        </div>
      </Marquee>
    </article>
  );
}

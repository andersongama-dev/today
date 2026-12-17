import Marquee from "react-fast-marquee";
import { Sparkle, ArrowRight } from "lucide-react";
export function FaixaEvento() {
  return (
    <article className="w-full bg-nevoa text-noite py-8 overflow-hidden select-none">
      {" "}
      <Marquee autoFill speed={60} pauseOnHover={false}>
        {" "}
        <div className="flex items-center gap-4 mx-2 text-lg md:text-xl font-semibold tracking-wide">
          {" "}
          <span>77 HORAS</span>{" "}
          <Sparkle className="w-4 h-4 fill-current shrink-0" />{" "}
          <span>4 DIAS</span>{" "}
          <Sparkle className="w-4 h-4 fill-current shrink-0" />{" "}
          <span>GUARAPIRANGA</span>{" "}
          <Sparkle className="w-4 h-4 fill-current shrink-0" />{" "}
          <span className="flex items-center gap-2">
            {" "}
            30.12 <ArrowRight className="w-5 h-5 stroke-[2.5] shrink-0" />{" "}
            02.01{" "}
          </span>{" "}
          <Sparkle className="w-4 h-4 fill-current shrink-0" />{" "}
        </div>{" "}
      </Marquee>{" "}
    </article>
  );
}

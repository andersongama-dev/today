type Ingresso = {
  titulo: string;
  preco: string;
  descricao?: string;
  status?: string;
  link?: string;
};

type IngressoCardProps = {
  ingresso: Ingresso;
  index: number;
  atual: number;
};

export default function IngressoCard({
  ingresso,
  index,
  atual,
}: IngressoCardProps) {
  const anterior = index < atual;
  const destaque = index === atual;
  const proximo = index === atual + 1;

  return (
    <div
      className={`
    ${destaque ? "bg-mata text-nevoa" : "bg-noite text-nevoa"}
    ${anterior ? "text-nevoa/40 border-ouro/30" : "border-ouro"}
    flex h-full min-h-72 flex-col gap-6
    border-2 sm:border-2 xl:border-y-0 xl:border-l-0
    ${index === 1 || index === 3 ? "sm:border-r-0 xl:border-r-2" : "sm:border-r-2"}
    p-6
    transition-all duration-300
    ${!anterior ? "hover:-translate-y-1 hover:shadow-lg" : ""}
  `}
    >
      <p className="text-sm sm:text-base font-medium tracking-widest uppercase leading-snug">
        {ingresso.titulo}
      </p>

      <h4
        className={`font-(family-name:--font-asimovian) text-5xl sm:text-6xl tracking-wide text-ouro ${
          anterior ? "opacity-50" : proximo ? "opacity-50" : ""
        }`}
      >
        {ingresso.preco}
      </h4>

      {ingresso.descricao && (
        <p
          className={`text-sm sm:text-base font-light ${
            proximo ? "text-nevoa/50" : "text-nevoa/80"
          }`}
        >
          {ingresso.descricao}
        </p>
      )}

      {anterior ? (
        <p className="text-sm font-semibold tracking-widest text-nevoa/40">
          ESGOTADO
        </p>
      ) : (
        ingresso.status && (
          <p
            className={`text-sm font-semibold tracking-widest ${
              proximo ? "text-ouro/50" : "text-ouro"
            }`}
          >
            {ingresso.status}
          </p>
        )
      )}

      {anterior ? (
        <button
          disabled
          className="mt-auto border-2 border-ouro/30 bg-transparent text-nevoa/30 py-3 text-center text-sm font-semibold tracking-widest cursor-not-allowed"
        >
          ESGOTADO
        </button>
      ) : (
        ingresso.link && (
          <a
            href={ingresso.link}
            className={`
              mt-auto block border-2 border-ouro py-3 text-center text-sm font-semibold tracking-widest
              transition-all duration-300 active:scale-95
              ${
                destaque
                  ? "bg-ouro text-noite hover:bg-transparent hover:text-ouro"
                  : "bg-transparent text-ouro hover:bg-ouro hover:text-noite"
              }
            `}
          >
            {ingresso.status === "EM BREVE" ? "ME AVISE" : "COMPRAR"}
          </a>
        )
      )}
    </div>
  );
}

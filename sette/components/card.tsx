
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
        ${destaque ? "text-noite bg-nevoa" : "text-nevoa bg-noite"}
        ${anterior ? "text-nevoa/50 border-nevoa/50" : "border-nevoa"}
        flex min-h-72 flex-col gap-6
        border-2 sm:border-2 xl:border-y-0 xl:border-l-0
        ${index === 1 || index === 3 ? "sm:border-r-0 xl:border-r-2" : "sm:border-r-2"}
        p-6
        transition-all duration-300
        ${!anterior ? "hover:-translate-y-1 hover:shadow-lg" : ""}
      `}
    >
      <p className="text-base font-bold leading-snug">
        {ingresso.titulo}
      </p>

      <h4
        className={`text-5xl tracking-tight ${proximo ? "text-nevoa/50" : ""}`}
      >
        {ingresso.preco}
      </h4>

      {ingresso.descricao && (
        <p
          className={`text-base font-bold ${proximo ? "text-nevoa/50" : ""}`}
        >
          {ingresso.descricao}
        </p>
      )}

      {anterior ? (
        <p className="text-base font-bold">ESGOTADO</p>
      ) : (
        ingresso.status && (
          <p
            className={`text-base font-bold ${proximo ? "text-nevoa/50" : ""}`}
          >
            {ingresso.status}
          </p>
        )
      )}

      {anterior ? (
        <button
          disabled
          className="mt-auto border-2 border-nevoa/50 bg-noite text-nevoa/50 py-3 text-center font-bold cursor-not-allowed"
        >
          ESGOTADO
        </button>
      ) : (
        ingresso.link && (
          <a
            href={ingresso.link}
            className={`
              mt-auto block border-2 py-3 text-center font-bold
              transition-all duration-300 active:scale-95
              ${
                destaque
                  ? "border-noite bg-noite text-nevoa hover:bg-transparent hover:text-noite"
                  : "border-nevoa bg-nevoa text-noite hover:bg-transparent hover:text-nevoa"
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

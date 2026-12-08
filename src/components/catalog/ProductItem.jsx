
import { useState } from "react";
import {
  Pencil,
  Trash2,
  Package,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Boxes,
} from "lucide-react";

function ProductItem({ product, onEditar, onExcluir }) {
  const [erroImagem, setErroImagem] = useState(false);

  const variacoes = Array.isArray(product.variacoes)
    ? product.variacoes
    : [];

  const variacoesAtivas = variacoes.filter(
    (variacao) => variacao.ativo !== false
  );

  const estoque = variacoesAtivas.reduce(
    (total, variacao) =>
      total + (Number(variacao.estoque) || 0),
    0
  );

  const preco = Number(product.preco);

  const imagemUrl = product.imagemUrl
    ? product.imagemUrl.startsWith("http")
      ? product.imagemUrl
      : `http://localhost:8080${
          product.imagemUrl.startsWith("/") ? "" : "/"
        }${product.imagemUrl}`
    : "";

  const tamanhos = [
    ...new Set(
      variacoesAtivas
        .map((variacao) => variacao.tamanho)
        .filter(Boolean)
    ),
  ];

  const status = !product.ativo
    ? {
        texto: "Arquivado",
        classe: "bg-slate-100 text-slate-600",
        icone: XCircle,
      }
    : estoque === 0
      ? {
          texto: "Sem estoque",
          classe: "bg-red-50 text-red-600",
          icone: AlertTriangle,
        }
      : estoque <= 5
        ? {
            texto: "Estoque baixo",
            classe: "bg-amber-50 text-amber-700",
            icone: AlertTriangle,
          }
        : {
            texto: "Em estoque",
            classe: "bg-emerald-50 text-emerald-700",
            icone: CheckCircle2,
          };

  const StatusIcon = status.icone;

  function handleEditar(event) {
  event.preventDefault();
  event.stopPropagation();

  if (typeof onEditar !== "function") {
    console.error("A função onEditar não foi recebida.");
    return;
  }

  console.log("Editando produto:", product.id, product.nome);

  onEditar(product);
}

function handleExcluir(event) {
  event.preventDefault();
  event.stopPropagation();

  if (typeof onExcluir !== "function") {
    console.error("A função onExcluir não foi recebida.");
    return;
  }

  onExcluir(product);
}

  return (
    <article
      className={`group rounded-2xl border bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-5 ${
        product.ativo
          ? "border-[#EEE5E1] hover:border-[#D9B7A8]"
          : "border-slate-200 bg-slate-50/70"
      }`}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">

        {/* IMAGEM */}
        <div className="relative h-24 w-24 shrink-0 self-start overflow-hidden rounded-xl bg-[#F8F0EB] sm:h-28 sm:w-28">
          {imagemUrl && !erroImagem ? (
            <img
              src={imagemUrl}
              alt={product.nome || "Imagem do produto"}
              className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                !product.ativo ? "grayscale opacity-70" : ""
              }`}
              loading="lazy"
              onError={() => setErroImagem(true)}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <Package size={34} className="text-[#B99B8D]" />
            </div>
          )}
        </div>

        {/* INFORMAÇÕES */}
        <div className="min-w-0 flex-1 space-y-2">

          <div>
            <h3 className="truncate text-base font-semibold text-[#542719]">
              {product.nome || "Produto sem nome"}
            </h3>

            <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[#8C756B]">
              {product.descricao?.trim() ||
                "Sem descrição cadastrada"}
            </p>
          </div>

          {/* STATUS */}
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${status.classe}`}
            >
              <StatusIcon size={13} />
              {status.texto}
            </span>

            <span className="inline-flex items-center gap-1 text-xs text-[#9A8981]">
              <Boxes size={13} />
              {variacoesAtivas.length}{" "}
              {variacoesAtivas.length === 1
                ? "variação"
                : "variações"}
            </span>
          </div>

          {/* TAMANHOS */}
          {tamanhos.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {tamanhos.map((tamanho) => (
                <span
                  key={tamanho}
                  className="rounded-md border border-[#EEE5E1] bg-[#FCF9F7] px-2 py-0.5 text-[11px] font-medium text-[#80685E]"
                >
                  {tamanho}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* PREÇO E ESTOQUE */}
        <div className="flex shrink-0 flex-row items-center justify-between gap-4 border-t border-[#F1EAE6] pt-3 sm:min-w-36 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
          <div className="sm:text-right">
            <p className="text-lg font-bold tracking-tight text-[#542719]">
              {Number.isFinite(preco)
                ? preco.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })
                : "Preço indisponível"}
            </p>

            <p className="mt-1 text-xs text-[#9A8981]">
              {estoque} unidades em estoque
            </p>
          </div>

          {/* AÇÕES */}
          <div className="flex items-center gap-2 sm:w-full sm:justify-end">
            <button
              type="button"
              onClick={handleEditar}
              className="relative z-10 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#EADDD5] bg-white px-3 py-2 text-xs font-medium text-[#70483A] transition hover:border-[#A83212] hover:bg-[#FFF7F3] hover:text-[#A83212]"
              aria-label={`Editar ${product.nome}`}
              title="Editar produto"
            >
              <Pencil size={14} />
              Editar
            </button>

            <button
              type="button"
              onClick={handleExcluir}
              className="relative z-10 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-red-100 bg-white px-3 py-2 text-xs font-medium text-red-500 transition hover:border-red-300 hover:bg-red-50"
              aria-label={`Arquivar ${product.nome}`}
              title="Arquivar produto"
            >
              <Trash2 size={14} />
              Excluir
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default ProductItem;


import { useEffect, useState } from "react";
import {
  Camera,
  Package,
  ImagePlus,
  Tags,
  Layers3,
  Plus,
  Trash2,
  X,
  Save,
  RotateCcw,
  DollarSign,
} from "lucide-react";

const API_URL = "http://localhost:8080";

function ProductEditForm({
  produto,
  categorias = [],
  onSalvar,
  onCancelar,
  salvando = false,
}) {
  const [formulario, setFormulario] = useState({
    nome: "",
    descricao: "",
    preco: "",
  });

  const [nomeCategoria, setNomeCategoria] = useState("");
  const [variacoes, setVariacoes] = useState([]);

  const [imagem, setImagem] = useState(null);
  const [previewImagem, setPreviewImagem] = useState("");

  const [erro, setErro] = useState("");

  // Preenche o formulário com os dados atuais do produto
  useEffect(() => {
    if (!produto) return;

    setFormulario({
      nome: produto.nome || "",
      descricao: produto.descricao || "",
      preco: produto.preco?.toString() || "",
    });

    setNomeCategoria(
      produto.nomeCategoria ||
      produto.categoria?.nome ||
      ""
    );

    setVariacoes(
      (produto.variacoes || []).map((variacao) => ({
        id: variacao.id,
        sku: variacao.sku || "",
        cor: variacao.cor || "",
        tamanho: variacao.tamanho || "",
        estoque: String(variacao.estoque ?? 0),
        preco: variacao.preco?.toString() || "",
      }))
    );

    setPreviewImagem(
      produto.imagemUrl
        ? produto.imagemUrl.startsWith("http")
          ? produto.imagemUrl
          : `${API_URL}${produto.imagemUrl}`
        : ""
    );

    setImagem(null);
    setErro("");
  }, [produto]);

  // Libera somente URLs temporárias criadas pelo navegador
  useEffect(() => {
    return () => {
      if (previewImagem?.startsWith("blob:")) {
        URL.revokeObjectURL(previewImagem);
      }
    };
  }, [previewImagem]);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormulario((anterior) => ({
      ...anterior,
      [name]: value,
    }));
  }

  function handleVariacaoChange(index, event) {
    const { name, value } = event.target;

    setVariacoes((anteriores) =>
      anteriores.map((variacao, i) =>
        i === index
          ? { ...variacao, [name]: value }
          : variacao
      )
    );
  }

  function adicionarVariacao() {
    setVariacoes((anteriores) => [
      ...anteriores,
      {
        sku: "",
        cor: "",
        tamanho: "",
        estoque: "0",
        preco: "",
      },
    ]);
  }

  function removerVariacao(index) {
    setVariacoes((anteriores) =>
      anteriores.filter((_, i) => i !== index)
    );
  }

  function handleImagemChange(event) {
    const arquivo = event.target.files?.[0];

    if (!arquivo) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(arquivo.type)) {
      setErro("Selecione uma imagem PNG, JPG ou WEBP.");
      event.target.value = "";
      return;
    }

    if (arquivo.size > 5 * 1024 * 1024) {
      setErro("A imagem deve ter no máximo 5 MB.");
      event.target.value = "";
      return;
    }

    setErro("");
    setImagem(arquivo);
    setPreviewImagem(URL.createObjectURL(arquivo));
  }

  function removerImagemSelecionada() {
    setImagem(null);

    setPreviewImagem(
      produto?.imagemUrl
        ? produto.imagemUrl.startsWith("http")
          ? produto.imagemUrl
          : `${API_URL}${produto.imagemUrl}`
        : ""
    );

    const input = document.getElementById("imagem-edicao");

    if (input) input.value = "";
  }

  function handleSubmit(event) {
    event.preventDefault();
    setErro("");

    if (!formulario.nome.trim()) {
      setErro("Informe o nome do produto.");
      return;
    }

    if (
      formulario.preco === "" ||
      !Number.isFinite(Number(formulario.preco)) ||
      Number(formulario.preco) < 0
    ) {
      setErro("Informe um preço válido.");
      return;
    }

    if (!nomeCategoria.trim()) {
      setErro("Selecione uma categoria.");
      return;
    }

    if (variacoes.length === 0) {
      setErro("Adicione pelo menos uma variação.");
      return;
    }

    const skus = variacoes.map((variacao) =>
      variacao.sku.trim()
    );

    if (skus.some((sku) => !sku)) {
      setErro("Informe o SKU de todas as variações.");
      return;
    }

    if (new Set(skus).size !== skus.length) {
      setErro("Cada variação deve ter um SKU diferente.");
      return;
    }

    for (let i = 0; i < variacoes.length; i++) {
      const variacao = variacoes[i];

      if (
        variacao.estoque.trim() === "" ||
        !/^\d+$/.test(variacao.estoque)
      ) {
        setErro(
          `Informe um estoque válido para a variação ${i + 1}.`
        );
        return;
      }

      if (
        variacao.preco !== "" &&
        (
          !Number.isFinite(Number(variacao.preco)) ||
          Number(variacao.preco) < 0
        )
      ) {
        setErro(
          `Informe um preço válido para a variação ${i + 1}.`
        );
        return;
      }
    }

    onSalvar({
      nome: formulario.nome.trim(),
      descricao: formulario.descricao.trim(),
      preco: Number(formulario.preco),
      nomeCategoria: nomeCategoria.trim(),

      variacoes: variacoes.map((variacao) => ({
        ...(variacao.id != null ? { id: variacao.id } : {}),
        sku: variacao.sku.trim(),
        cor: variacao.cor.trim(),
        tamanho: variacao.tamanho.trim(),
        estoque: Number(variacao.estoque),
        preco:
          variacao.preco === ""
            ? null
            : Number(variacao.preco),
      })),

      imagem,
    });
  }

  const campoClass =
    "w-full rounded-xl border border-[#EEE5E1] bg-[#FFFCFA] px-4 py-3 text-sm text-[#542719] placeholder:text-[#A99A94] outline-none transition focus:border-[#A83212] focus:ring-2 focus:ring-[#A83212]/10";

  const labelClass =
    "mb-2 block text-sm font-semibold text-[#542719]";

  const secaoClass =
    "rounded-2xl border border-[#EEE5E1] bg-white p-5 sm:p-6";

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 font-['Poppins']"
    >
      {/* Cabeçalho */}
      <div className="flex flex-col gap-3 border-b border-[#EEE5E1] pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF0E9] text-[#A83212]">
            <Package size={23} />
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#542719]">
              Editar produto
            </h2>

            <p className="mt-1 text-sm text-[#9A8981]">
              Atualize as informações do produto da sua loja.
            </p>
          </div>
        </div>

        <span className="w-fit rounded-full bg-[#FFF0E9] px-3 py-1.5 text-xs font-semibold text-[#A83212]">
          Edição de produto
        </span>
      </div>

      {/* Mensagem de erro */}
      {erro && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <X size={18} className="mt-0.5 shrink-0" />
          {erro}
        </div>
      )}

      {/* Informações gerais */}
      <section className={secaoClass}>
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0E9] text-[#A83212]">
            <Package size={19} />
          </div>

          <div>
            <h3 className="font-bold text-[#542719]">
              Informações gerais
            </h3>

            <p className="text-xs text-[#9A8981]">
              Nome, categoria e descrição do produto.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label htmlFor="nome-edicao" className={labelClass}>
              Nome do produto *
            </label>

            <input
              id="nome-edicao"
              name="nome"
              value={formulario.nome}
              onChange={handleChange}
              placeholder="Ex: Camiseta oversized"
              className={campoClass}
              required
            />
          </div>

          <div>
            <label htmlFor="categoria-edicao" className={labelClass}>
              Categoria *
            </label>

            <div className="relative">
              <Tags
                size={17}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9A8981]"
              />

              <select
                id="categoria-edicao"
                value={nomeCategoria}
                onChange={(event) =>
                  setNomeCategoria(event.target.value)
                }
                className={`${campoClass} pl-11`}
                required
              >
                <option value="">Selecione uma categoria</option>

                {categorias.map((categoria) => (
                  <option key={categoria.id} value={categoria.nome}>
                    {categoria.nome}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="descricao-edicao" className={labelClass}>
              Descrição
            </label>

            <textarea
              id="descricao-edicao"
              name="descricao"
              value={formulario.descricao}
              onChange={handleChange}
              placeholder="Descreva as características do produto..."
              rows={4}
              className={`${campoClass} resize-y`}
            />

            <p className="mt-2 text-xs text-[#9A8981]">
              Uma boa descrição ajuda seus clientes a conhecerem melhor o produto.
            </p>
          </div>
        </div>
      </section>

      {/* Imagem */}
      <section className={secaoClass}>
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0E9] text-[#A83212]">
            <ImagePlus size={19} />
          </div>

          <div>
            <h3 className="font-bold text-[#542719]">
              Imagem do produto
            </h3>

            <p className="text-xs text-[#9A8981]">
              Atualize a imagem que aparece na vitrine.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-dashed border-[#D9B9AD] bg-[#FFFCFA] p-5">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center">
            <div className="flex h-36 w-36 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#EEE5E1] bg-[#FFF0E9]">
              {previewImagem ? (
                <img
                  src={previewImagem}
                  alt="Imagem do produto"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center gap-2 text-[#A83212]">
                  <Camera size={32} />
                  <span className="text-xs font-medium">
                    Sem imagem
                  </span>
                </div>
              )}
            </div>

            <div className="flex-1 text-center sm:text-left">
              <h4 className="font-semibold text-[#542719]">
                Fotografia do produto
              </h4>

              <p className="mt-1 text-sm text-[#9A8981]">
                Escolha uma imagem para atualizar a apresentação do produto.
              </p>

              <label
                htmlFor="imagem-edicao"
                className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#A83212] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#84270F]"
              >
                <Camera size={17} />
                Escolher imagem
              </label>

              <input
                id="imagem-edicao"
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleImagemChange}
                className="hidden"
              />

              <p className="mt-2 text-xs text-[#9A8981]">
                PNG, JPG ou WEBP. Máximo de 5 MB.
              </p>
            </div>
          </div>

          {imagem && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#EEE5E1] bg-white p-3">
              <div className="flex min-w-0 items-center gap-2">
                <ImagePlus size={17} className="shrink-0 text-[#A83212]" />
                <span className="truncate text-sm text-[#542719]">
                  {imagem.name}
                </span>
              </div>

              <button
                type="button"
                onClick={removerImagemSelecionada}
                className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#A83212] transition hover:text-[#84270F]"
              >
                <RotateCcw size={14} />
                Desfazer troca
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Preço */}
      <section className={secaoClass}>
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0E9] text-[#A83212]">
            <DollarSign size={19} />
          </div>

          <div>
            <h3 className="font-bold text-[#542719]">
              Precificação
            </h3>

            <p className="text-xs text-[#9A8981]">
              Defina o preço padrão do produto.
            </p>
          </div>
        </div>

        <div className="max-w-sm">
          <label htmlFor="preco-edicao" className={labelClass}>
            Preço padrão (R$) *
          </label>

          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#9A8981]">
              R$
            </span>

            <input
              id="preco-edicao"
              name="preco"
              type="number"
              min="0"
              step="0.01"
              value={formulario.preco}
              onChange={handleChange}
              placeholder="0,00"
              className={`${campoClass} pl-12`}
              required
            />
          </div>

          <p className="mt-2 text-xs text-[#9A8981]">
            Será utilizado nas variações que não possuírem preço próprio.
          </p>
        </div>
      </section>

      {/* Variações */}
      <section className={secaoClass}>
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0E9] text-[#A83212]">
              <Layers3 size={19} />
            </div>

            <div>
              <h3 className="font-bold text-[#542719]">
                Variações do produto
              </h3>

              <p className="text-xs text-[#9A8981]">
                Gerencie tamanhos, cores, SKUs e estoques.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={adicionarVariacao}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#A83212] px-4 py-2.5 text-sm font-semibold text-[#A83212] transition hover:bg-[#FFF0E9]"
          >
            <Plus size={17} />
            Adicionar variação
          </button>
        </div>

        <div className="space-y-4">
          {variacoes.map((variacao, index) => (
            <div
              key={variacao.id ?? `nova-${index}`}
              className="rounded-2xl border border-[#EEE5E1] bg-[#FFFCFA] p-4 sm:p-5"
            >
              <div className="mb-5 flex items-center justify-between gap-3 border-b border-[#EEE5E1] pb-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFF0E9] text-sm font-bold text-[#A83212]">
                    {index + 1}
                  </span>

                  <div>
                    <h4 className="text-sm font-bold text-[#542719]">
                      Variação {index + 1}
                    </h4>

                    <p className="text-xs text-[#9A8981]">
                      {variacao.id != null
                        ? `Código de variação: ${variacao.id}`
                        : "Nova variação"}
                    </p>
                  </div>
                </div>

                {variacoes.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removerVariacao(index)}
                    className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                  >
                    <Trash2 size={15} />
                    Remover
                  </button>
                )}
              </div>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor={`sku-edicao-${index}`}
                    className={labelClass}
                  >
                    SKU *
                  </label>

                  <input
                    id={`sku-edicao-${index}`}
                    name="sku"
                    value={variacao.sku}
                    onChange={(event) =>
                      handleVariacaoChange(index, event)
                    }
                    placeholder="Ex: CAM-001-P"
                    className={campoClass}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor={`cor-edicao-${index}`}
                      className={labelClass}
                    >
                      Cor
                    </label>

                    <input
                      id={`cor-edicao-${index}`}
                      name="cor"
                      value={variacao.cor}
                      onChange={(event) =>
                        handleVariacaoChange(index, event)
                      }
                      placeholder="Ex: Preto"
                      className={campoClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`tamanho-edicao-${index}`}
                      className={labelClass}
                    >
                      Tamanho
                    </label>

                    <input
                      id={`tamanho-edicao-${index}`}
                      name="tamanho"
                      value={variacao.tamanho}
                      onChange={(event) =>
                        handleVariacaoChange(index, event)
                      }
                      placeholder="Ex: P, M, G ou GG"
                      className={campoClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor={`estoque-edicao-${index}`}
                      className={labelClass}
                    >
                      Quantidade em estoque *
                    </label>

                    <input
                      id={`estoque-edicao-${index}`}
                      name="estoque"
                      type="number"
                      min="0"
                      step="1"
                      value={variacao.estoque}
                      onChange={(event) =>
                        handleVariacaoChange(index, event)
                      }
                      placeholder="0"
                      className={campoClass}
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`preco-variacao-edicao-${index}`}
                      className={labelClass}
                    >
                      Preço próprio (R$)
                    </label>

                    <input
                      id={`preco-variacao-edicao-${index}`}
                      name="preco"
                      type="number"
                      min="0"
                      step="0.01"
                      value={variacao.preco}
                      onChange={(event) =>
                        handleVariacaoChange(index, event)
                      }
                      placeholder="Usar preço padrão"
                      className={campoClass}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}

          {variacoes.length === 0 && (
            <div className="rounded-2xl border border-dashed border-[#D9B9AD] bg-[#FFFCFA] px-4 py-10 text-center">
              <Layers3
                size={30}
                className="mx-auto text-[#A83212]"
              />

              <p className="mt-3 font-semibold text-[#542719]">
                Nenhuma variação adicionada
              </p>

              <p className="mt-1 text-sm text-[#9A8981]">
                Adicione pelo menos uma variação para continuar.
              </p>

              <button
                type="button"
                onClick={adicionarVariacao}
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#A83212] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#84270F]"
              >
                <Plus size={16} />
                Adicionar variação
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Rodapé */}
      <div className="flex flex-col gap-4 rounded-2xl border border-[#EEE5E1] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-[#9A8981]">
          <span className="font-semibold text-[#A83212]">*</span>{" "}
          Campos obrigatórios. Confira os dados antes de salvar.
        </p>

        <div className="flex flex-col-reverse gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onCancelar}
            disabled={salvando}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#EEE5E1] bg-white px-5 py-3 text-sm font-semibold text-[#542719] transition hover:bg-[#FFFCFA] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <X size={17} />
            Cancelar
          </button>

          <button
            type="submit"
            disabled={salvando}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#A83212] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#84270F] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Save size={17} />
            {salvando ? "Salvando..." : "Salvar alterações"}
          </button>
        </div>
      </div>
    </form>
  );
}

export default ProductEditForm;

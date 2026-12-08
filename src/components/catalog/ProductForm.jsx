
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
} from "lucide-react";

function ProductForm({
  onSalvar,
  onCancelar,
  salvando = false,
  categorias = [],
}) {
  const [formulario, setFormulario] = useState({
    nome: "",
    descricao: "",
    preco: "",
  });

  const [nomeCategoria, setNomeCategoria] = useState("");
  const [modoCategoria, setModoCategoria] = useState("existente");

  const [variacoes, setVariacoes] = useState([
    { sku: "", cor: "", tamanho: "", estoque: "0", preco: "" },
  ]);

  const [erro, setErro] = useState("");
  const [imagem, setImagem] = useState(null);
  const [previewImagem, setPreviewImagem] = useState("");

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

    setVariacoes((anterior) =>
      anterior.map((variacao, i) =>
        i === index ? { ...variacao, [name]: value } : variacao
      )
    );
  }

  function adicionarVariacao() {
    setVariacoes((anterior) => [
      ...anterior,
      { sku: "", cor: "", tamanho: "", estoque: "0", preco: "" },
    ]);
  }

  function removerVariacao(index) {
    setVariacoes((anterior) =>
      anterior.filter((_, i) => i !== index)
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

  function removerImagem() {
    setImagem(null);
    setPreviewImagem("");

    const input = document.getElementById("imagem-produto");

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
      setErro(
        modoCategoria === "existente"
          ? "Selecione uma categoria."
          : "Informe o nome da nova categoria."
      );
      return;
    }

    if (variacoes.length === 0) {
      setErro("Adicione pelo menos uma variação.");
      return;
    }

    const skus = variacoes.map((variacao) => variacao.sku.trim());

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
        setErro(`Informe um estoque válido para a variação ${i + 1}.`);
        return;
      }

      if (
        variacao.preco !== "" &&
        (!Number.isFinite(Number(variacao.preco)) ||
          Number(variacao.preco) < 0)
      ) {
        setErro(`Informe um preço válido para a variação ${i + 1}.`);
        return;
      }
    }

    onSalvar({
      nome: formulario.nome.trim(),
      descricao: formulario.descricao.trim(),
      preco: Number(formulario.preco),
      nomeCategoria: nomeCategoria.trim(),
      variacoes: variacoes.map((variacao) => ({
        sku: variacao.sku.trim(),
        cor: variacao.cor.trim(),
        tamanho: variacao.tamanho.trim(),
        estoque: Number(variacao.estoque),
        preco:
          variacao.preco === "" ? null : Number(variacao.preco),
      })),
      imagem,
    });
  }

  const campoClass =
    "w-full rounded-xl border border-[#EADDD5] bg-[#FFFCFA] px-4 py-3 text-sm text-[#542719] placeholder:text-[#B5A39A] outline-none transition focus:border-[#A83212] focus:ring-2 focus:ring-[#A83212]/10";

  const labelClass =
    "mb-2 block text-sm font-semibold text-[#684638]";

  const secaoClass =
    "rounded-2xl border border-[#EEE5E1] bg-white p-5 sm:p-6";

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 font-['Poppins']"
    >
      {/* Cabeçalho */}
      <div className="flex flex-col gap-3 rounded-2xl bg-[#542719] p-6 text-white sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="text-xs font-medium uppercase tracking-widest text-[#EBC4B8]">
            Catálogo da loja
          </span>

          <h2 className="mt-2 text-2xl font-semibold">
            Novo produto
          </h2>

          <p className="mt-1 text-sm text-white/70">
            Adicione um produto e organize suas variações.
          </p>
        </div>

        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
          <Package size={28} />
        </div>
      </div>

      {erro && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <X size={18} className="mt-0.5 shrink-0" />
          {erro}
        </div>
      )}

      {/* Informações gerais */}
      <section className={secaoClass}>
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0E9] text-[#A83212]">
            <Package size={20} />
          </div>

          <div>
            <h3 className="font-semibold text-[#542719]">
              Informações gerais
            </h3>
            <p className="text-xs text-[#9A8981]">
              Dados principais do produto
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label htmlFor="nome" className={labelClass}>
              Nome do produto *
            </label>
            <input
              id="nome"
              name="nome"
              value={formulario.nome}
              onChange={handleChange}
              placeholder="Ex.: Camiseta básica oversized"
              className={campoClass}
              required
            />
          </div>

          <div>
            <label htmlFor="modoCategoria" className={labelClass}>
              Categoria *
            </label>

            <select
              id="modoCategoria"
              value={modoCategoria}
              onChange={(event) => {
                setModoCategoria(event.target.value);
                setNomeCategoria("");
              }}
              className={campoClass}
            >
              <option value="existente">Selecionar categoria existente</option>
              <option value="nova">Criar nova categoria</option>
            </select>

            {modoCategoria === "existente" ? (
              <select
                id="nomeCategoria"
                value={nomeCategoria}
                onChange={(event) => setNomeCategoria(event.target.value)}
                className={`${campoClass} mt-3`}
                required
              >
                <option value="">Selecione uma categoria</option>

                {categorias.map((categoria) => (
                  <option key={categoria.id} value={categoria.nome}>
                    {categoria.nome}
                  </option>
                ))}
              </select>
            ) : (
              <input
                id="nomeCategoria"
                type="text"
                value={nomeCategoria}
                onChange={(event) => setNomeCategoria(event.target.value)}
                placeholder="Ex.: Camisetas, Calças, Acessórios"
                className={`${campoClass} mt-3`}
                maxLength={100}
                required
              />
            )}
          </div>

          <div>
            <label htmlFor="descricao" className={labelClass}>
              Descrição
            </label>
            <textarea
              id="descricao"
              name="descricao"
              value={formulario.descricao}
              onChange={handleChange}
              placeholder="Descreva as características do produto..."
              rows={4}
              className={`${campoClass} resize-y`}
            />
          </div>
        </div>
      </section>

      {/* Imagem */}
      <section className={secaoClass}>
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0E9] text-[#A83212]">
            <ImagePlus size={20} />
          </div>

          <div>
            <h3 className="font-semibold text-[#542719]">
              Imagem do produto
            </h3>
            <p className="text-xs text-[#9A8981]">
              Apresente seu produto aos clientes
            </p>
          </div>
        </div>

        <input
          id="imagem-produto"
          type="file"
          accept="image/png,image/jpeg,image/webp"
          onChange={handleImagemChange}
          className="hidden"
        />

        {previewImagem ? (
          <div className="flex flex-col items-center gap-4 rounded-xl border border-[#EEE5E1] bg-[#FFFCFA] p-5 sm:flex-row">
            <img
              src={previewImagem}
              alt="Prévia do produto"
              className="h-36 w-36 rounded-xl object-cover"
            />

            <div className="flex-1 text-center sm:text-left">
              <p className="font-semibold text-[#542719]">
                Imagem selecionada
              </p>
              <p className="mt-1 max-w-xs truncate text-sm text-[#9A8981]">
                {imagem?.name}
              </p>

              <button
                type="button"
                onClick={removerImagem}
                className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-red-600 hover:text-red-700"
              >
                <Trash2 size={15} />
                Remover imagem
              </button>
            </div>
          </div>
        ) : (
          <label
            htmlFor="imagem-produto"
            className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#DCC5B9] bg-[#FFFCFA] px-5 py-10 text-center transition hover:border-[#A83212] hover:bg-[#FFF8F4]"
          >
            <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF0E9] text-[#A83212]">
              <Camera size={26} />
            </div>

            <span className="text-sm font-semibold text-[#542719]">
              Clique para selecionar uma imagem
            </span>
            <span className="mt-2 text-xs text-[#9A8981]">
              PNG, JPG ou WEBP · Máximo de 5 MB
            </span>
          </label>
        )}
      </section>

      {/* Preço */}
      <section className={secaoClass}>
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0E9] text-[#A83212]">
            <Tags size={20} />
          </div>

          <div>
            <h3 className="font-semibold text-[#542719]">
              Precificação
            </h3>
            <p className="text-xs text-[#9A8981]">
              Defina o valor padrão do produto
            </p>
          </div>
        </div>

        <label htmlFor="preco" className={labelClass}>
          Preço padrão (R$) *
        </label>
        <input
          id="preco"
          name="preco"
          type="number"
          min="0"
          step="0.01"
          value={formulario.preco}
          onChange={handleChange}
          placeholder="0,00"
          className={campoClass}
          required
        />
        <p className="mt-2 text-xs text-[#9A8981]">
          Será utilizado nas variações sem preço próprio.
        </p>
      </section>

      {/* Variações */}
      <section className={secaoClass}>
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0E9] text-[#A83212]">
              <Layers3 size={20} />
            </div>

            <div>
              <h3 className="font-semibold text-[#542719]">
                Variações do produto
              </h3>
              <p className="text-xs text-[#9A8981]">
                Gerencie tamanho, cor e estoque
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={adicionarVariacao}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#EADDD5] px-4 py-2.5 text-sm font-semibold text-[#A83212] transition hover:bg-[#FFF5F0]"
          >
            <Plus size={17} />
            Adicionar variação
          </button>
        </div>

        <div className="space-y-4">
          {variacoes.map((variacao, index) => (
            <div
              key={index}
              className="rounded-xl border border-[#EEE5E1] bg-[#FFFCFA] p-4 sm:p-5"
            >
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <span className="text-xs font-medium text-[#A83212]">
                    VARIAÇÃO {String(index + 1).padStart(2, "0")}
                  </span>
                  <h4 className="mt-1 font-semibold text-[#542719]">
                    Dados da variação
                  </h4>
                </div>

                {variacoes.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removerVariacao(index)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-red-500 transition hover:bg-red-50"
                    title="Remover variação"
                    aria-label={`Remover variação ${index + 1}`}
                  >
                    <Trash2 size={17} />
                  </button>
                )}
              </div>

              <div className="space-y-4">
                <div>
                  <label htmlFor={`sku-${index}`} className={labelClass}>
                    SKU *
                  </label>
                  <input
                    id={`sku-${index}`}
                    name="sku"
                    value={variacao.sku}
                    onChange={(event) => handleVariacaoChange(index, event)}
                    placeholder="Ex.: CAM-PRE-P"
                    className={campoClass}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor={`cor-${index}`} className={labelClass}>
                      Cor
                    </label>
                    <input
                      id={`cor-${index}`}
                      name="cor"
                      value={variacao.cor}
                      onChange={(event) => handleVariacaoChange(index, event)}
                      placeholder="Ex.: Preto"
                      className={campoClass}
                    />
                  </div>

                  <div>
                    <label htmlFor={`tamanho-${index}`} className={labelClass}>
                      Tamanho
                    </label>
                    <input
                      id={`tamanho-${index}`}
                      name="tamanho"
                      value={variacao.tamanho}
                      onChange={(event) => handleVariacaoChange(index, event)}
                      placeholder="Ex.: P, M, G ou 40"
                      className={campoClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor={`estoque-${index}`} className={labelClass}>
                      Quantidade em estoque *
                    </label>
                    <input
                      id={`estoque-${index}`}
                      name="estoque"
                      type="number"
                      min="0"
                      step="1"
                      value={variacao.estoque}
                      onChange={(event) => handleVariacaoChange(index, event)}
                      className={campoClass}
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`preco-variacao-${index}`}
                      className={labelClass}
                    >
                      Preço próprio (R$)
                    </label>
                    <input
                      id={`preco-variacao-${index}`}
                      name="preco"
                      type="number"
                      min="0"
                      step="0.01"
                      value={variacao.preco}
                      onChange={(event) => handleVariacaoChange(index, event)}
                      placeholder="Usar preço padrão"
                      className={campoClass}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <p className="px-1 text-xs text-[#9A8981]">
        * Campos obrigatórios. O estoque é controlado separadamente para cada variação.
      </p>

      {/* Ações */}
      <div className="flex flex-col-reverse gap-3 rounded-2xl border border-[#EEE5E1] bg-white p-4 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancelar}
          disabled={salvando}
          className="rounded-xl border border-[#EADDD5] px-6 py-3 text-sm font-semibold text-[#684638] transition hover:bg-[#FFFCFA] disabled:opacity-50"
        >
          Cancelar
        </button>

        <button
          type="submit"
          disabled={salvando}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#A83212] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#86280F] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Save size={17} />
          {salvando ? "Cadastrando..." : "Cadastrar produto"}
        </button>
      </div>
    </form>
  );
}

export default ProductForm;

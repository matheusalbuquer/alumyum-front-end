import { useEffect, useRef, useState } from "react";

import Sidebar from "../../components/sidebar/Sidebar";
import CatalogHeader from "../../components/catalog/CatalogHeader";
import CatalogStats from "../../components/catalog/CatalogStats";
import ProductForm from "../../components/catalog/ProductForm";
import ProductEditForm from "../../components/catalog/ProductEditForm";
import ProductList from "../../components/catalog/ProductList";

import {
  cadastrarProduto,
  editarProduto,
  listarProdutos,
  listarProdutosPorCategoria,
  excluirProduto,
} from "../../services/productService";

import {
  listarCategorias,
  cadastrarCategoria,
} from "../../services/categoriaService";

function Catalog() {
  // Controle dos formulários
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [produtoEditando, setProdutoEditando] = useState(null);

  // Dados
  const [produtos, setProdutos] = useState([]);
  const [categorias, setCategorias] = useState([]);


  const [produtosFiltrados, setProdutosFiltrados] = useState([]);
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("");

  const formularioRef = useRef(null);


  // Estados de carregamento
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [excluindo, setExcluindo] = useState(false);

  // Exclusão
  const [produtoExcluindo, setProdutoExcluindo] = useState(null);

  // Mensagens
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  // ==========================================
  // CARREGAR PRODUTOS
  // ==========================================

  useEffect(() => {
  if (mostrarFormulario && formularioRef.current) {
    formularioRef.current.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
}, [mostrarFormulario, produtoEditando]);


  // ==========================================
  // CARREGAR CATEGORIAS
  // ==========================================

  async function carregarCategorias() {
    try {
      const resultado = await listarCategorias();

      if (!Array.isArray(resultado)) {
        throw new Error(
          "A API não retornou uma lista de categorias válida."
        );
      }

      setCategorias(resultado);
    } catch (error) {
      console.error("Erro ao carregar categorias:", error);

      setErro(
        error.message || "Não foi possível carregar as categorias."
      );
    }
  }

  // ==========================================
  // CARREGAMENTO INICIAL
  // ==========================================

  useEffect(() => {
    carregarProdutos();
    carregarCategorias();
  }, []);

  // ==========================================
  // ABRIR CADASTRO
  // ==========================================

  function abrirCadastro() {
    setProdutoEditando(null);
    setErro("");
    setSucesso("");
    setMostrarFormulario(true);
  }

  // ==========================================
  // ABRIR EDIÇÃO
  // ==========================================

  function abrirEdicao(produto) {
    setProdutoEditando(produto);
    setErro("");
    setSucesso("");
    setMostrarFormulario(true);
  }
  


  
  async function carregarProdutos() {
    setCarregando(true);
    setErro("");

    try {
      const resultado = await listarProdutos();

      const lista = Array.isArray(resultado)
        ? resultado
        : Array.isArray(resultado?.content)
          ? resultado.content
          : null;

      if (lista === null) {
        throw new Error(
          "A API não retornou uma lista de produtos válida."
        );
      }

      setProdutos(lista);
      setProdutosFiltrados(lista);
      setCategoriaSelecionada("");

    } catch (error) {
      console.error("Erro ao carregar produtos:", error);

      setErro(
        error.message || "Não foi possível carregar os produtos."
      );

      setProdutos([]);
      setProdutosFiltrados([]);

    } finally {
      setCarregando(false);
    }
  }


  async function handleFiltrarCategoria(event) {
    const categoriaId = event.target.value;

    setCategoriaSelecionada(categoriaId);
    setErro("");

    // Selecionou todas: volta para a lista completa já carregada
    if (!categoriaId) {
      setProdutosFiltrados(produtos);
      return;
    }

    setCarregando(true);

    try {
      const resultado = await listarProdutosPorCategoria(
        categoriaId,
        0,
        10
      );

      setProdutosFiltrados(resultado);

    } catch (error) {
      console.error("Erro ao filtrar categoria:", error);

      setErro(
        error.message || "Não foi possível filtrar os produtos."
      );

      setProdutosFiltrados([]);
    } finally {
      setCarregando(false);
    }
  }



  // ==========================================
  // CANCELAR FORMULÁRIO
  // ==========================================

  function handleCancelar() {
    setMostrarFormulario(false);
    setProdutoEditando(null);
    setErro("");
  }

  // ==========================================
  // CADASTRAR OU EDITAR PRODUTO
  // ==========================================

  async function handleSalvarProduto(dadosProduto) {
    setSalvando(true);
    setErro("");
    setSucesso("");

    try {
      const nomeCategoria = dadosProduto.nomeCategoria?.trim();

      if (!nomeCategoria) {
        throw new Error("Selecione ou informe uma categoria.");
      }

      // Procurar categoria existente
      let categoria = categorias.find(
        (item) =>
          item.nome?.trim().toLocaleLowerCase("pt-BR") ===
          nomeCategoria.toLocaleLowerCase("pt-BR")
      );

      // Criar categoria caso não exista
      if (!categoria) {
        categoria = await cadastrarCategoria(nomeCategoria);

        if (!categoria?.id) {
          throw new Error(
            "Não foi possível identificar a categoria cadastrada."
          );
        }

        setCategorias((anteriores) => [
          ...anteriores,
          categoria,
        ]);
      }

      const produtoPayload = {
        ...dadosProduto,
        nomeCategoria: categoria.nome,
      };

      if (produtoEditando?.id) {
        // EDIÇÃO
        await editarProduto(
          produtoEditando.id,
          produtoPayload
        );

        setSucesso("Produto atualizado com sucesso!");
      } else {
        // CADASTRO
        await cadastrarProduto(produtoPayload);

        setSucesso("Produto cadastrado com sucesso!");
      }

      setMostrarFormulario(false);
      setProdutoEditando(null);

      await Promise.all([
        carregarProdutos(),
        carregarCategorias(),
      ]);

    } catch (error) {
      console.error("Erro ao salvar produto:", error);

      setErro(
        error.response?.data?.message ||
        error.message ||
        "Não foi possível salvar o produto."
      );
    } finally {
      setSalvando(false);
    }
  }

  // ==========================================
  // ABRIR CONFIRMAÇÃO DE EXCLUSÃO
  // ==========================================

  function abrirExclusao(produto) {
    setProdutoExcluindo(produto);
    setErro("");
    setSucesso("");
  }

  // ==========================================
  // CANCELAR EXCLUSÃO
  // ==========================================

  function cancelarExclusao() {
    if (excluindo) return;

    setProdutoExcluindo(null);
  }

  // ==========================================
  // EXCLUIR PRODUTO
  // ==========================================

  async function handleExcluirProduto() {
    if (!produtoExcluindo?.id || excluindo) return;

    setExcluindo(true);
    setErro("");
    setSucesso("");

    try {
      await excluirProduto(produtoExcluindo.id);

      useEffect(() => {
      if (!mostrarFormulario || !formularioRef.current) return;

      requestAnimationFrame(() => {
        formularioRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
    }, [mostrarFormulario, produtoEditando]);

      setSucesso("Produto excluído com sucesso!");

      setProdutoExcluindo(null);

    } catch (error) {
      console.error("Erro ao excluir produto:", error);

      setErro(
        error.message || "Não foi possível excluir o produto."
      );

    } finally {
      setExcluindo(false);
    }
  }

  // ==========================================
  // RENDERIZAÇÃO
  // ==========================================

  return (
    <div className="flex h-screen">
      <Sidebar />

      <main className="min-w-0 flex-1 overflow-y-auto p-6 md:p-8">
        <div className="mx-auto max-w-7xl space-y-8">

          <CatalogHeader
            onNovoProduto={abrirCadastro}
          />

          <CatalogStats
            produtos={produtos}
            categorias={categorias}
          />

          {/* MENSAGEM DE ERRO */}
          {erro && (
            <div
              role="alert"
              className="rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400"
            >
              {erro}
            </div>
          )}

          {/* MENSAGEM DE SUCESSO */}
          {sucesso && (
            <div
              role="status"
              className="rounded-lg border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-400"
            >
              {sucesso}
            </div>
          )}

          
         
              {/* FORMULÁRIO DE CADASTRO OU EDIÇÃO */}
              {mostrarFormulario && (
                <div
                  ref={formularioRef}
                  className="scroll-mt-6"
                >
                  {produtoEditando ? (
                    <ProductEditForm
                      key={produtoEditando.id}
                      produto={produtoEditando}
                      categorias={categorias}
                      onSalvar={handleSalvarProduto}
                      onCancelar={handleCancelar}
                      salvando={salvando}
                    />
                  ) : (
                    <ProductForm
                      key="novo"
                      categorias={categorias}
                      onSalvar={handleSalvarProduto}
                      onCancelar={handleCancelar}
                      salvando={salvando}
                    />
                  )}
                </div>
              )}


          {/* LISTA DE PRODUTOS */}
          <section className="space-y-4">

            {/* FILTRO POR CATEGORIA */}
            <div className="rounded-2xl border border-[#EEE5E1] bg-white p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                <div>
                  <h3 className="text-sm font-semibold text-[#542719]">
                    Filtrar produtos
                  </h3>

                  <p className="mt-1 text-xs text-[#9A8981]">
                    Encontre produtos de uma categoria específica.
                  </p>
                </div>

                <div className="relative w-full sm:max-w-xs">
                  <select
                    value={categoriaSelecionada}
                    onChange={handleFiltrarCategoria}
                    disabled={carregando}
                    className="w-full cursor-pointer appearance-none rounded-xl border border-[#EEE5E1] bg-[#FFFCFA] px-4 py-3 pr-10 text-sm text-[#542719] outline-none transition focus:border-[#A83212] focus:ring-2 focus:ring-[#A83212]/10 disabled:opacity-60"
                  >
                    <option value="">Todas as categorias</option>

                    {categorias.map((categoria) => (
                      <option key={categoria.id} value={categoria.id}>
                        {categoria.nome}
                      </option>
                    ))}
                  </select>

                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#A83212]">
                    ▼
                  </span>
                </div>

              </div>
            </div>


            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold font-['Poppins'] text-[#542719]">
                Produtos cadastrados
              </h2>

              <button
                type="button"
                onClick={carregarProdutos}
                disabled={carregando}
                className="text-sm text-blue-500 hover:text-blue-700 disabled:opacity-50"
              >
                {carregando ? "Atualizando..." : "Atualizar lista"}
              </button>
            </div>

            {carregando ? (
              <p className="text-sm text-slate-400">
                Carregando produtos...
              </p>
            ) : (
             <ProductList
                products={produtosFiltrados}
                onEditar={abrirEdicao}
                onExcluir={abrirExclusao}
                categoriaSelecionada={categoriaSelecionada}
              />
            )}

          </section>

        </div>
      </main>

      {/* ====================================== */}
      {/* MODAL DE CONFIRMAÇÃO DE EXCLUSÃO       */}
      {/* ====================================== */}

      {produtoExcluindo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              cancelarExclusao();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-exclusao"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
          >

            {/* ÍCONE */}
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
              <span className="text-2xl font-bold text-red-600">
                !
              </span>
            </div>

            {/* TÍTULO */}
            <h2
              id="titulo-exclusao"
              className="text-xl font-semibold text-[#542719]"
            >
              Excluir produto?
            </h2>

            {/* DESCRIÇÃO */}
            <p className="mt-3 text-sm leading-relaxed text-gray-600">
              Tem certeza de que deseja excluir{" "}
              <strong className="text-[#542719]">
                {produtoExcluindo.nome}
              </strong>
              ?

              <br />

              Essa ação não poderá ser desfeita.
            </p>

            {/* BOTÕES */}
            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

              <button
                type="button"
                onClick={cancelarExclusao}
                disabled={excluindo}
                className="rounded-lg bg-bege px-5 py-3 text-sm font-medium text-[#542719] transition hover:bg-[#eadbd2] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancelar
              </button>

              <button
                type="button"
                onClick={handleExcluirProduto}
                disabled={excluindo}
                className="rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {excluindo
                  ? "Excluindo..."
                  : "Sim, excluir produto"}
              </button>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default Catalog;

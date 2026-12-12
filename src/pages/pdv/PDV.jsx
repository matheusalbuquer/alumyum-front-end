
import { useCallback, useEffect, useState } from "react";

import Sidebar from "../../components/sidebar/Sidebar";

import BuscaProdutos from "../../components/pdv/BuscaProdutos";
import ListaProdutos from "../../components/pdv/ListaProdutos";
import Carrinho from "../../components/pdv/Carrinho";
import ResumoVenda from "../../components/pdv/ResumoVenda";
import ModalPagamento from "../../components/pdv/ModalPagamento";

import {
    obterUsuarioLogado,
    listarProdutosPDV,
    criarVendaPDV,
} from "../../services/pdvService";

function PDV() {
    const [usuario, setUsuario] = useState(null);
    const [produtos, setProdutos] = useState([]);
    const [itensCarrinho, setItensCarrinho] = useState([]);

    const [termo, setTermo] = useState("");
    const [desconto, setDesconto] = useState("0");

    const [modalAberto, setModalAberto] = useState(false);

    const [carregando, setCarregando] = useState(true);
    const [salvando, setSalvando] = useState(false);

    const [erro, setErro] = useState("");
    const [sucesso, setSucesso] = useState("");

    const subtotal = itensCarrinho.reduce(
        (total, item) => total + item.precoUnitario * item.quantidade,
        0
    );

    const descontoNumerico = Math.max(0, Number(desconto) || 0);
    const total = Math.max(0, subtotal - descontoNumerico);

    const carregarProdutos = useCallback(async (busca = "") => {
        try {
            const resultado = await listarProdutosPDV(busca);
            setProdutos(resultado);
        } catch (error) {
            console.error("Erro ao carregar produtos do PDV:", error);
            setErro(error.message || "Não foi possível carregar os produtos.");
        }
    }, []);

    useEffect(() => {
        async function iniciarPDV() {
            setCarregando(true);
            setErro("");

            try {
                const dadosUsuario = await obterUsuarioLogado();

                if (!dadosUsuario?.lojaId) {
                    throw new Error("Não foi possível identificar a loja deste usuário.");
                }

                setUsuario(dadosUsuario);

                const lista = await listarProdutosPDV();
                setProdutos(lista);
            } catch (error) {
                console.error("Erro ao iniciar PDV:", error);
                setErro(error.message || "Não foi possível iniciar o PDV.");
            } finally {
                setCarregando(false);
            }
        }

        iniciarPDV();
    }, []);

    // Busca com pequeno intervalo para evitar várias requisições
    useEffect(() => {
        if (!usuario?.lojaId) return;

        const intervalo = setTimeout(() => {
            carregarProdutos(termo);
        }, 350);

        return () => clearTimeout(intervalo);
    }, [termo, usuario, carregarProdutos]);

    function adicionarAoCarrinho(produto, variacao) {
        setErro("");
        setSucesso("");

        if (!variacao?.id) {
            setErro("Não foi possível identificar a variação selecionada.");
            return;
        }

        if (!variacao.ativo) {
            setErro("Esta variação está inativa.");
            return;
        }

        const estoque = Number(variacao.estoque || 0);

        if (estoque <= 0) {
            setErro("Esta variação está sem estoque.");
            return;
        }

        const preco = Number(
            variacao.preco ?? produto.preco ?? 0
        );

        setItensCarrinho((anteriores) => {
            const existente = anteriores.find(
                (item) => item.variacaoProdutoId === variacao.id
            );

            if (existente) {
                if (existente.quantidade >= estoque) {
                    setErro("Quantidade máxima disponível em estoque atingida.");
                    return anteriores;
                }

                return anteriores.map((item) =>
                    item.variacaoProdutoId === variacao.id
                        ? { ...item, quantidade: item.quantidade + 1 }
                        : item
                );
            }

            return [
                ...anteriores,
                {
                    variacaoProdutoId: variacao.id,
                    produtoId: produto.id,
                    nomeProduto: produto.nome,
                    imagemUrl: produto.imagemUrl,
                    sku: variacao.sku,
                    cor: variacao.cor,
                    tamanho: variacao.tamanho,
                    precoUnitario: preco,
                    estoque,
                    quantidade: 1,
                },
            ];
        });
    }

    function alterarQuantidade(variacaoProdutoId, quantidade) {
        const novaQuantidade = Number(quantidade);

        setItensCarrinho((anteriores) =>
            anteriores.map((item) => {
                if (item.variacaoProdutoId !== variacaoProdutoId) {
                    return item;
                }

                return {
                    ...item,
                    quantidade: Math.min(
                        item.estoque,
                        Math.max(1, novaQuantidade || 1)
                    ),
                };
            })
        );
    }

    function removerDoCarrinho(variacaoProdutoId) {
        setItensCarrinho((anteriores) =>
            anteriores.filter(
                (item) => item.variacaoProdutoId !== variacaoProdutoId
            )
        );
    }

    async function finalizarVenda(dadosPagamento) {
        if (!usuario?.lojaId) {
            setErro("Não foi possível identificar a loja.");
            return;
        }

        if (itensCarrinho.length === 0) {
            setErro("Adicione produtos ao carrinho antes de finalizar.");
            return;
        }

        if (descontoNumerico > subtotal) {
            setErro("O desconto não pode ser maior que o subtotal.");
            return;
        }

        setSalvando(true);
        setErro("");
        setSucesso("");

        const venda = {
            nomeCliente: dadosPagamento.nomeCliente || null,
            telefoneCliente: dadosPagamento.telefoneCliente || null,
            desconto: descontoNumerico,
            formaPagamento: dadosPagamento.formaPagamento,
            itens: itensCarrinho.map((item) => ({
                variacaoProdutoId: item.variacaoProdutoId,
                quantidade: item.quantidade,
            })),
        };

        try {
            const resultado = await criarVendaPDV(
                usuario.lojaId,
                venda
            );

            setSucesso(
                `Venda ${resultado?.numeroPedido || ""} registrada com sucesso!`
            );

            setItensCarrinho([]);
            setDesconto("0");
            setModalAberto(false);

            await carregarProdutos(termo);
        } catch (error) {
            console.error("Erro ao finalizar venda:", error);
            setErro(error.message || "Não foi possível registrar a venda.");
        } finally {
            setSalvando(false);
        }
    }

    if (carregando) {
        return (
            <div className="flex h-screen bg-[#FFFCFA]">
                <Sidebar />
                <main className="flex flex-1 items-center justify-center">
                    <p className="text-sm text-[#9A8981]">
                        Preparando o caixa...
                    </p>
                </main>
            </div>
        );
    }

    return (
        <div className="flex h-screen bg-[#FFFCFA]">
            <Sidebar />

            <main className="min-w-0 flex-1 overflow-y-auto p-5 md:p-8">
                <div className="mx-auto max-w-7xl space-y-6">

                    <header>
                        <p className="text-sm font-semibold tracking-wider text-[#E30613]">
                            OPERAÇÃO DE LOJA
                        </p>

                        <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h1 className="font-['Poppins'] text-2xl font-bold text-[#70151C]">
                                    Ponto de venda
                                </h1>

                                <p className="mt-1 text-sm text-[#927B7B]">
                                    Registre vendas e acompanhe os produtos da sua loja.
                                </p>
                            </div>

                            <div className="rounded-xl border border-[#F1DCDD] bg-white px-4 py-2">
                                <p className="text-xs text-[#927B7B]">Loja conectada</p>
                                <p className="text-sm font-semibold text-[#70151C]">
                                    {usuario?.nome || "Minha loja"}
                                </p>
                            </div>
                        </div>
                    </header>

                    {erro && (
                        <div
                            role="alert"
                            className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                        >
                            {erro}
                        </div>
                    )}

                    {sucesso && (
                        <div
                            role="status"
                            className="rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-700"
                        >
                            {sucesso}
                        </div>
                    )}

                    <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_390px]">

                        <section className="min-w-0 space-y-4">
                            <BuscaProdutos
                                termo={termo}
                                onChange={setTermo}
                            />

                            <ListaProdutos
                                produtos={produtos}
                                onAdicionar={adicionarAoCarrinho}
                            />
                        </section>

                        <aside className="space-y-4 xl:sticky xl:top-6">
                            <Carrinho
                                itens={itensCarrinho}
                                onAlterarQuantidade={alterarQuantidade}
                                onRemover={removerDoCarrinho}
                            />

                            <ResumoVenda
                                subtotal={subtotal}
                                desconto={desconto}
                                onDescontoChange={setDesconto}
                                total={total}
                                quantidadeItens={itensCarrinho.reduce(
                                    (quantidade, item) => quantidade + item.quantidade,
                                    0
                                )}
                                onFinalizar={() => {
                                    setErro("");
                                    setModalAberto(true);
                                }}
                            />
                        </aside>
                    </div>
                </div>
            </main>

            <ModalPagamento
                aberto={modalAberto}
                total={total}
                salvando={salvando}
                onFechar={() => !salvando && setModalAberto(false)}
                onConfirmar={finalizarVenda}
            />
        </div>
    );
}

export default PDV;

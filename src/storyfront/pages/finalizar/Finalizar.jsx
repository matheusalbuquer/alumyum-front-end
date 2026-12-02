import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
    ArrowLeft,
    Truck,
    Package,
    CreditCard,
    Store,
    MapPin,
    Pencil,
    Check,
    Circle,
    Info,
    Lock,
    ShoppingCart,
} from "lucide-react";

import { useCarrinho } from "../../context/CardContext";
import Navbar from "../../components/navbar/Navbar"

const Finalizar = () => {
    const { slug } = useParams();

    const {
        itens,
        total,
        quantidadeTotal,
    } = useCarrinho();

    const [tipoEntrega, setTipoEntrega] = useState("entrega");
    const [formaPagamento, setFormaPagamento] = useState("entrega");
    const [valorEntrada, setValorEntrada] = useState("");
    const [editandoEndereco, setEditandoEndereco] = useState(false);
    const [endereco, setEndereco] = useState(
        "Rua do Campo, 123 - Centro, Itapissuma - PE, 53700-000"
    );

    const frete = 0;
    const valorTotal = Number(total || 0) + frete;

    function formatarPreco(valor) {
        return Number(valor || 0).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
        });
    }

    function confirmarPedido() {
        if (itens.length === 0) {
            alert("Seu carrinho está vazio.");
            return;
        }

        alert("Pedido pronto para ser confirmado!");
    }

    return (
        <div className="min-h-screen bg-gray-50 px-4 pt-10 font-['Poppins'] lg:px-8">

            <Navbar />

            <main className="pt-15 pb-10">

                <div className="mx-auto max-w-6xl">

                    {/* Cabeçalho */}
                    <div className="mb-6">

                        <Link
                            to={`/${slug}/cart`}
                            className="mb-4 inline-flex items-center gap-2 text-sm text-gray-600 transition hover:text-temp-1"
                        >
                            <ArrowLeft size={18} />
                            Voltar ao carrinho
                        </Link>

                        <h1 className="text-3xl font-bold text-temp-1">
                            Finalizar Pedido
                        </h1>

                        <p className="mt-1 text-sm text-gray-500">
                            Revise as informações, escolha a forma de entrega e o pagamento.
                        </p>

                    </div>

                    {/* Conteúdo principal */}
                    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1.6fr_1fr]">

                        {/* Coluna esquerda */}
                        <div className="flex flex-col gap-5">

                            {/* Entrega ou retirada */}
                            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

                                <div className="mb-5 flex items-center gap-2">
                                    <Truck className="text-temp-1" size={25} />

                                    <h2 className="text-lg font-bold text-gray-900">
                                        1. Entrega ou Retirada
                                    </h2>
                                </div>

                                {/* Opções de entrega */}
                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                                    {/* Entrega */}
                                    <button
                                        type="button"
                                        onClick={() => setTipoEntrega("entrega")}
                                        className={`flex cursor-pointer items-center justify-between rounded-xl border-2 p-4 text-left transition ${tipoEntrega === "entrega"
                                            ? "border-temp-1 bg-red-50/40"
                                            : "border-gray-200 hover:border-temp-1"
                                            }`}
                                    >
                                        <div className="flex items-center gap-3">

                                            <Truck
                                                size={25}
                                                className="shrink-0 text-temp-1"
                                            />

                                            <div>
                                                <h3 className="font-bold text-gray-900">
                                                    Entrega
                                                </h3>

                                                <p className="text-xs text-gray-500">
                                                    Receba no seu endereço
                                                </p>
                                            </div>

                                        </div>

                                        {tipoEntrega === "entrega" ? (
                                            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-temp-1 text-white">
                                                <Check size={15} />
                                            </span>
                                        ) : (
                                            <Circle size={23} className="shrink-0 text-gray-300" />
                                        )}

                                    </button>

                                    {/* Retirada */}
                                    <button
                                        type="button"
                                        onClick={() => setTipoEntrega("retirada")}
                                        className={`flex items-center cursor-pointer justify-between rounded-xl border-2 p-4 text-left transition ${tipoEntrega === "retirada"
                                            ? "border-temp-1 bg-red-50/40"
                                            : "border-gray-200 hover:border-temp-1"
                                            }`}
                                    >
                                        <div className="flex items-center gap-3">

                                            <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-gray-50">
                                                <Store size={23} className="text-temp-1" />
                                            </div>

                                            <div>
                                                <h3 className="font-bold text-gray-900">
                                                    Retirada na loja
                                                </h3>

                                                <p className="text-xs text-gray-500">
                                                    Retire em nosso ponto físico
                                                </p>
                                            </div>

                                        </div>

                                        {tipoEntrega === "retirada" ? (
                                            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-temp-1 text-white">
                                                <Check size={15} />
                                            </span>
                                        ) : (
                                            <Circle size={23} className="shrink-0 text-gray-300" />
                                        )}

                                    </button>

                                </div>

                                {/* Endereço */}
                                {tipoEntrega === "entrega" && (
                                    <div className="mt-5">

                                        <div className="mb-3 flex items-center gap-2">
                                            <MapPin size={20} className="text-temp-1" />

                                            <h3 className="font-bold text-gray-900">
                                                Endereço de entrega
                                            </h3>
                                        </div>

                                        <div className="flex flex-col justify-between gap-3 rounded-xl border border-gray-200 p-4 sm:flex-row sm:items-center">

                                            {editandoEndereco ? (
                                                <div className="flex-1">
                                                    <input
                                                        type="text"
                                                        value={endereco}
                                                        onChange={(e) => setEndereco(e.target.value)}
                                                        className="w-full rounded-lg border border-gray-300 p-2 text-sm outline-none focus:border-temp-1"
                                                        placeholder="Digite seu endereço"
                                                    />
                                                </div>
                                            ) : (
                                                <div className="flex items-center gap-3">
                                                    <MapPin
                                                        size={22}
                                                        className="shrink-0 text-temp-1"
                                                    />

                                                    <p className="text-sm text-gray-700">
                                                        {endereco}
                                                    </p>
                                                </div>
                                            )}

                                            <button
                                                type="button"
                                                onClick={() => setEditandoEndereco(!editandoEndereco)}
                                                className="flex shrink-0 cursor-pointer items-center gap-2 text-sm font-bold text-temp-1 hover:underline"
                                            >
                                                {editandoEndereco ? (
                                                    <>
                                                        <Check size={16} />
                                                        Salvar
                                                    </>
                                                ) : (
                                                    <>
                                                        <Pencil size={16} />
                                                        Alterar
                                                    </>
                                                )}
                                            </button>

                                        </div>

                                    </div>
                                )}

                                {tipoEntrega === "retirada" && (
                                    <div className="mt-5 rounded-xl border border-gray-200 p-4">
                                        <div className="flex items-center gap-3">
                                            <Store className="shrink-0 text-temp-1" size={22} />

                                            <div>
                                                <h3 className="font-bold text-gray-900">
                                                    Retirada na loja
                                                </h3>

                                                <p className="text-sm text-gray-500">
                                                    O endereço e o horário de retirada serão informados pela loja.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                )}

                            </section>

                            {/* Forma de pagamento */}
                            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

                                <div className="mb-5 flex items-center gap-2">
                                    <CreditCard size={25} className="text-temp-1" />

                                    <h2 className="text-lg font-bold text-gray-900">
                                        2. Forma de Pagamento
                                    </h2>
                                </div>

                                <div className="flex flex-col gap-3">

                                    {/* Pagamento na entrega */}
                                    <button
                                        type="button"
                                        onClick={() => setFormaPagamento("entrega")}
                                        className={`flex cursor-pointer items-center justify-between rounded-xl border-2 p-4 text-left transition ${formaPagamento === "entrega"
                                            ? "border-temp-1 bg-red-50/40"
                                            : "border-gray-200 hover:border-temp-1"
                                            }`}
                                    >
                                        <div className="flex items-center gap-3">

                                            <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-gray-50">
                                                <CreditCard size={23} className="text-temp-1" />
                                            </div>

                                            <div>
                                                <h3 className="font-bold text-gray-900">
                                                    Pagamento na entrega
                                                </h3>

                                                <p className="text-xs text-gray-500">
                                                    Pague em dinheiro ou cartão ao receber o pedido.
                                                </p>
                                            </div>

                                        </div>

                                        {formaPagamento === "entrega" ? (
                                            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-temp-1 text-white">
                                                <Check size={15} />
                                            </span>
                                        ) : (
                                            <Circle size={23} className="shrink-0 text-gray-300" />
                                        )}

                                    </button>

                                    {/* Entrada + restante */}
                                    <button
                                        type="button"
                                        onClick={() => setFormaPagamento("entrada")}
                                        className={`flex items-center cursor-pointer justify-between rounded-xl border-2 p-4 text-left transition ${formaPagamento === "entrada"
                                            ? "border-temp-1 bg-red-50/40"
                                            : "border-gray-200 hover:border-temp-1"
                                            }`}
                                    >
                                        <div className="flex items-center gap-3">

                                            <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-gray-50">
                                                <CreditCard size={23} className="text-temp-1" />
                                            </div>

                                            <div>
                                                <h3 className="font-bold text-gray-900">
                                                    Entrada + restante na entrega
                                                </h3>

                                                <p className="text-xs text-gray-500">
                                                    Pague uma parte agora e o restante ao receber.
                                                </p>
                                            </div>

                                        </div>

                                        {formaPagamento === "entrada" ? (
                                            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-temp-1 text-white">
                                                <Check size={15} />
                                            </span>
                                        ) : (
                                            <Circle size={23} className="shrink-0 text-gray-300" />
                                        )}

                                    </button>

                                    {/* Pagamento na retirada */}
                                    <button
                                        type="button"
                                        onClick={() => setFormaPagamento("retirada")}
                                        className={`flex items-center cursor-pointer justify-between rounded-xl border-2 p-4 text-left transition ${formaPagamento === "retirada"
                                            ? "border-temp-1 bg-red-50/40"
                                            : "border-gray-200 hover:border-temp-1"
                                            }`}
                                    >
                                        <div className="flex items-center gap-3">

                                            <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-gray-50">
                                                <Store size={23} className="text-temp-1" />
                                            </div>

                                            <div>
                                                <h3 className="font-bold text-gray-900">
                                                    Pagamento na retirada
                                                </h3>

                                                <p className="text-xs text-gray-500">
                                                    Pague no momento da retirada na loja.
                                                </p>
                                            </div>

                                        </div>

                                        {formaPagamento === "retirada" ? (
                                            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-temp-1 text-white">
                                                <Check size={15} />
                                            </span>
                                        ) : (
                                            <Circle size={23} className="shrink-0 text-gray-300" />
                                        )}

                                    </button>

                                </div>

                                {/* Valor da entrada */}
                                {formaPagamento === "entrada" && (
                                    <div className="mt-5 flex flex-col gap-3 rounded-xl bg-bege p-4 sm:flex-row sm:items-center">

                                        <label className="font-bold text-sm text-gray-800">
                                            Valor da entrada (opcional)
                                        </label>

                                        <div className="flex items-center overflow-hidden rounded-lg border border-gray-300 bg-white">

                                            <span className="border-r border-gray-200 px-3 py-3 text-sm text-gray-600">
                                                R$
                                            </span>

                                            <input
                                                type="number"
                                                min="0"
                                                max={valorTotal}
                                                value={valorEntrada}
                                                onChange={(e) => setValorEntrada(e.target.value)}
                                                placeholder="0,00"
                                                className="w-full min-w-0 px-3 py-3 text-sm outline-none"
                                            />

                                        </div>

                                        <span className="text-xs text-gray-500">
                                            Ex.: R$ 50,00
                                        </span>

                                    </div>
                                )}

                            </section>

                        </div>

                        {/* Coluna direita - Resumo */}
                        <aside className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm lg:sticky lg:top-6">

                            <div className="flex items-center gap-3 border-b border-gray-200 p-5">
                                <ShoppingCart size={25} className="text-temp-1" />

                                <h2 className="text-xl font-bold text-gray-900">
                                    Resumo do Pedido
                                </h2>
                            </div>

                            <div className="p-5">

                                {/* Produtos */}
                                <div className="flex flex-col gap-5">

                                    {itens.map((produto) => (
                                        <div
                                            key={produto.id}
                                            className="flex gap-4"
                                        >

                                            <img
                                                src={produto.imagem || produto.img || "/images/sem-imagem.png"}
                                                alt={produto.nome}
                                                className="size-20 shrink-0 rounded-xl bg-gray-100 object-cover"
                                            />

                                            <div className="min-w-0 flex-1">

                                                <h3 className="font-bold text-gray-900">
                                                    {produto.nome}
                                                </h3>

                                                {produto.tamanho && (
                                                    <p className="mt-1 text-sm text-gray-500">
                                                        Tamanho: {produto.tamanho}
                                                    </p>
                                                )}

                                                <p className="mt-3 text-sm text-gray-500">
                                                    Quantidade: {produto.quantidade}
                                                </p>

                                            </div>

                                            <span className="shrink-0 text-sm font-bold text-gray-900">
                                                {formatarPreco(
                                                    Number(produto.preco) * Number(produto.quantidade)
                                                )}
                                            </span>

                                        </div>
                                    ))}

                                    {itens.length === 0 && (
                                        <p className="py-4 text-center text-sm text-gray-500">
                                            Seu carrinho está vazio.
                                        </p>
                                    )}

                                </div>

                                <div className="my-5 border-t border-gray-200" />

                                {/* Valores */}
                                <div className="flex flex-col gap-4">

                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-gray-700">
                                            Subtotal ({quantidadeTotal} itens)
                                        </span>

                                        <span className="font-bold text-gray-900">
                                            {formatarPreco(total)}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between text-sm">
                                        <div className="flex items-center gap-2">
                                            <span className="font-medium text-gray-700">
                                                Frete
                                            </span>

                                            <Info size={16} className="text-gray-500" />
                                        </div>

                                        <span className="font-bold text-green-600">
                                            {formatarPreco(frete)}
                                        </span>
                                    </div>

                                </div>

                                <div className="my-5 border-t border-gray-200" />

                                {/* Total */}
                                <div className="flex items-center justify-between">
                                    <span className="text-xl font-bold text-gray-900">
                                        Total
                                    </span>

                                    <span className="text-2xl font-bold text-temp-1">
                                        {formatarPreco(valorTotal)}
                                    </span>
                                </div>

                                {/* Confirmar pedido */}
                                <button
                                    type="button"
                                    onClick={confirmarPedido}
                                    disabled={itens.length === 0}
                                    className="mt-7 cursor-pointer flex w-full items-center justify-center gap-3 rounded-xl bg-temp-1 px-5 py-4 font-bold text-white transition hover:brightness-90 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    <Check size={22} />
                                    Confirmar Pedido
                                </button>

                                {/* Compra segura */}
                                <div className="mt-6 flex flex-col items-center text-center">

                                    <div className="flex items-center gap-2 font-bold text-gray-800">
                                        <Lock size={19} className="text-temp-1" />
                                        <span>Compra segura</span>
                                    </div>

                                    <p className="mt-1 text-xs text-gray-500">
                                        Seus dados estão protegidos.
                                    </p>

                                </div>

                            </div>

                        </aside>

                    </div>

                </div>

            </main>
        </div>
    );
};

export default Finalizar;
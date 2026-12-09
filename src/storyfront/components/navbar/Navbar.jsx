
import { NavLink, useParams } from "react-router-dom";
import { ShoppingBag, Store } from "lucide-react";

import { useCarrinho } from "../../context/CardContext";

export default function Navbar({ personalizacao = {}, nomeLoja }) {
    const { slug } = useParams();
    const { itens } = useCarrinho();

    const corPrimaria = personalizacao.corPrimaria || "#873713";
    const corSecundaria = personalizacao.corSecundaria || "#F5EDE7";
    const corFundo = personalizacao.corFundo || "#FAF9F7";
    const corTexto = personalizacao.corTexto || "#321D15";

    const quantidadeCarrinho = itens.reduce(
        (total, item) => total + Number(item.quantidade || 0),
        0
    );

    const logo = personalizacao.logoUrl || null;

    const nomeExibido =
        nomeLoja ||
        personalizacao.nomeLoja ||
        slug
            ?.replaceAll("-", " ")
            .replace(/\b\w/g, (letra) => letra.toUpperCase()) ||
        "Minha loja";

    return (
        <header
            className="sticky top-0 z-50 w-full border-b font-['Poppins']"
            style={{
                backgroundColor: corFundo,
                borderColor: corSecundaria,
            }}
        >
            <nav className="mx-auto flex h-[76px] max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:px-16">

                {/* Identidade da loja */}
                <NavLink
                    to={`/${slug}`}
                    className="flex min-w-0 items-center gap-3"
                >
                    {logo ? (
                        <img
                            src={logo}
                            alt={`Logo ${nomeExibido}`}
                            onError={(e) => {
                                e.currentTarget.style.display = "none";
                            }}
                            className="h-11 w-11 shrink-0 rounded-full border bg-white object-contain shadow-sm"
                            style={{ borderColor: corSecundaria }}
                        />
                    ) : (
                        <div
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white"
                            style={{ backgroundColor: corPrimaria }}
                        >
                            <Store size={21} />
                        </div>
                    )}

                            <div className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
                                <span
                                    className="max-w-[180px] truncate text-lg font-bold sm:max-w-none sm:text-xl"
                                    style={{ color: corTexto }}
                                >
                                    {nomeExibido}
                                </span>

                                {/* Status sempre verde, independente da personalização */}
                                <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#B9DDCA] bg-[#F0FAF4] px-3 py-1 text-[10px] font-semibold text-[#27845D] sm:text-xs">
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#2BA66A]" />
                                    Aberta
                                </span>
                            </div>
                </NavLink>

                {/* Carrinho */}
             <NavLink
                to={`/${slug}/cart`}
                aria-label={`Carrinho com ${quantidadeCarrinho} itens`}
                className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#EEE5DF] bg-[#FAF7F4] text-[#321D15] transition hover:bg-[#F0E9E3]"
            >
                <ShoppingBag size={21} strokeWidth={1.7} />

                {quantidadeCarrinho > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border border-white bg-[#FAF7F4] px-1 text-[10px] font-bold text-[#321D15]">
                        {quantidadeCarrinho}
                    </span>
                )}
            </NavLink>
            </nav>
        </header>
    );
}

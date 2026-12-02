

import { useState } from "react";
import { Info } from "lucide-react";

import { abasProduto } from "./data";

export default function AbasProduto({ produto }) {
    const [abaAtiva, setAbaAtiva] = useState("descricao");

    return (
        <section className="mt-12 rounded-2xl border border-[#EEE5E1] bg-white p-5 sm:p-7">

            {/* Navegação das abas */}
            <div className="flex flex-wrap gap-6 border-b border-[#EEE5E1]">

                {abasProduto.map((aba) => (
                    <button
                        key={aba.id}
                        type="button"
                        onClick={() => setAbaAtiva(aba.id)}
                        className={`relative pb-4 text-sm font-bold transition ${abaAtiva === aba.id
                            ? "text-[#B51B00]"
                            : "text-gray-500 hover:text-[#B51B00]"
                            }`}
                    >
                        {aba.nome}

                        {abaAtiva === aba.id && (
                            <span className="absolute bottom-0 left-0 h-[3px] w-full rounded-full bg-[#B51B00]" />
                        )}
                    </button>
                ))}

            </div>

            <div className="pt-6">

                {/* Descrição */}
                {abaAtiva === "descricao" && (
                    <div className="max-w-4xl">

                        <h2 className="mb-3 text-lg font-bold text-[#211B1B]">
                            Sobre o produto
                        </h2>

                        <p className="text-sm leading-7 text-gray-600">
                            {produto.descricao}
                        </p>

                        <div className="mt-5 flex items-start gap-3 rounded-xl bg-[#FBF6F3] p-4">

                            <Info
                                size={20}
                                className="mt-0.5 shrink-0 text-[#B51B00]"
                            />

                            <p className="text-sm leading-6 text-gray-600">
                                As imagens e informações são ilustrativas.
                                Confira as especificações do produto e a
                                disponibilidade do tamanho antes de finalizar
                                sua compra.
                            </p>

                        </div>

                    </div>
                )}

                {/* Características */}
                {abaAtiva === "caracteristicas" && (
                    <div>

                        <h2 className="mb-4 text-lg font-bold text-[#211B1B]">
                            Informações gerais
                        </h2>

                        <div className="grid grid-cols-1 gap-x-10 sm:grid-cols-2">

                            {produto.caracteristicas.map((item, index) => (
                                <div
                                    key={item.nome}
                                    className={`flex justify-between gap-4 border-b border-[#F0EAE7] py-4 ${index % 2 === 0
                                        ? "sm:pr-5"
                                        : "sm:pl-5"
                                        }`}
                                >
                                    <span className="text-sm text-gray-500">
                                        {item.nome}
                                    </span>

                                    <strong className="text-right text-sm text-[#211B1B]">
                                        {item.valor}
                                    </strong>
                                </div>
                            ))}

                        </div>

                    </div>
                )}

                {/* Entrega e devolução */}
                {abaAtiva === "entrega" && (
                    <div className="max-w-4xl">

                        <h2 className="mb-3 text-lg font-bold text-[#211B1B]">
                            Entrega e devolução
                        </h2>

                        <p className="text-sm leading-7 text-gray-600">
                            O prazo e o valor da entrega dependem do CEP
                            informado no momento da compra. Para trocas e
                            devoluções, consulte as condições e os prazos
                            estabelecidos pela loja.
                        </p>

                    </div>
                )}

            </div>

        </section>
    );
}

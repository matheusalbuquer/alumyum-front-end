
import React from 'react'
import { Check } from "lucide-react";
import pattern from "../../assets/pattern-3.svg";

const funcionalidadesBasic = [
    "Acesso à plataforma",
    "Chatbot inteligente",
    "Dashboard de gerenciamento",
    "Vitrine personalizada",
];

const funcionalidadesPro = [
    "Mapeamento de frete por região",
];

const funcionalidadesMaster = [
    "Mais opções de personalização da IA",
];

export default function Planos() {
    const planos = [
        {
            nome: "Basic",
            preco: "119,99",
            descricao: "Recursos essenciais para sua empresa.",
            funcionalidades: funcionalidadesBasic,
            cor: "text-yellow-500",
            corPreco: "bg-yellow-500",
            corDescricao: "text-yellow-600",
            animacao: "plano-delay-1",
        },
        {
            nome: "Pro",
            preco: "199,99",
            descricao: "Tudo do plano Basic além de mais.",
            funcionalidades: funcionalidadesPro,
            cor: "text-orange-600",
            corPreco: "bg-orange-600",
            corDescricao: "text-orange-600",
            animacao: "plano-delay-2",
        },
        {
            nome: "Master",
            preco: "279,99",
            descricao: "A experiência completa.",
            funcionalidades: funcionalidadesMaster,
            cor: "text-temp",
            corPreco: "bg-temp",
            corDescricao: "text-temp",
            animacao: "plano-delay-3",
            destaque: true,
        },
    ];

    return (
        <section
            id="planos"
            className="font-['Poppins'] relative z-10 min-h-1 items-center gap-12 bg-cover bg-center bg-no-repeat px-6 py-20 md:grid-cols-2 md:gap-16 lg:px-[7vw] lg:py-24"
            style={{ backgroundImage: `url(${pattern})` }}
        >
            <h1 className="font-['Fraunces',serif] mb-10 flex justify-center text-center text-4xl font-bold sm:text-5xl md:text-6xl">
                Nossos Planos
            </h1>

            <div className="
                grid grid-cols-1
                sm:grid-cols-2
                xl:grid-cols-3
                gap-8
                justify-items-center
                items-stretch
                w-full max-w-7xl mx-auto
                px-4 sm:px-6
            ">
                {planos.map((plano) => (
                    <div
                        key={plano.nome}
                        className={`
                            plano-card
                            plano-animado
                            ${plano.animacao}
                            ${plano.destaque ? "plano-master" : ""}
                            cursor-pointer
                            flex flex-col items-center
                            gap-5
                            w-full max-w-[450px]
                            min-h-[500px] h-full
                            overflow-hidden
                            rounded-3xl
                            bg-white
                            shadow-[0_20px_60px_rgba(26,5,8,0.08)]
                            py-8
                        `}
                    >
                        <div>
                            <h2 className={`font-bold text-2xl sm:text-3xl ${plano.cor}`}>
                                {plano.nome}
                            </h2>
                        </div>

                        <div className="w-full">
                            <h3 className={`
                                p-4 sm:p-5 mb-5
                                text-xl sm:text-2xl
                                font-bold
                                ${plano.corPreco}
                                w-full flex justify-center
                                text-center text-white
                            `}>
                                R$: {plano.preco}
                            </h3>

                            <p className={`
                                px-3 text-center
                                text-base sm:text-lg
                                font-semibold
                                ${plano.corDescricao}
                            `}>
                                {plano.descricao}
                            </p>
                        </div>

                        <div className="w-full px-5 flex flex-col gap-3 my-5">
                            {plano.funcionalidades.map((item, index) => (
                                <div
                                    key={index}
                                    className="flex items-center font-semibold gap-3"
                                >
                                    <span className="
                                        flex h-6 w-6 shrink-0
                                        items-center justify-center
                                        rounded-full bg-bege text-temp-1
                                    ">
                                        <Check size={15} strokeWidth={3} />
                                    </span>

                                    <span className="font-['Poppins'] text-sm text-marrom-1">
                                        {item}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div className="w-full px-5 mt-auto">
                            <button className="
                                bg-temp-1 text-white
                                hover:-translate-y-1
                                transition cursor-pointer
                                p-4 rounded-lg
                                w-full font-bold
                            ">
                                Assinar
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

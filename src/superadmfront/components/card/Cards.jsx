
import {
    Store,
    CheckCircle2,
    Ban,
    Users,
} from "lucide-react";

const indicadores = [
    {
        titulo: "Total de lojas",
        chave: "total",
        icone: Store,
        cor: "#E8301F",
        fundo: "#FFF0ED",
    },
    {
        titulo: "Lojas ativas",
        chave: "ativas",
        icone: CheckCircle2,
        cor: "#159447",
        fundo: "#EAF8EF",
    },
    {
        titulo: "Lojas suspensas",
        chave: "suspensas",
        icone: Ban,
        cor: "#DC2626",
        fundo: "#FEF2F2",
    },
    {
        titulo: "Administradores vinculados",
        chave: "administradores",
        icone: Users,
        cor: "#7C3AED",
        fundo: "#F5F3FF",
    },
];

export default function Cards({ lojas = [], carregando = false }) {
    const estatisticas = {
        total: lojas.length,
        ativas: lojas.filter((loja) => loja.ativa === true).length,
        suspensas: lojas.filter((loja) => loja.ativa === false).length,
        administradores: lojas.filter(
            (loja) => Boolean(loja.administradorEmail)
        ).length,
    };

    return (
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">
            {indicadores.map((item) => {
                const Icon = item.icone;

                return (
                    <article
                        key={item.chave}
                        className="rounded-2xl border border-[#F0E5E2] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                    >
                        <div className="flex items-center justify-between">
                            <div
                                className="flex h-11 w-11 items-center justify-center rounded-xl"
                                style={{ backgroundColor: item.fundo }}
                            >
                                <Icon
                                    size={22}
                                    style={{ color: item.cor }}
                                />
                            </div>
                        </div>

                        <p className="mt-5 text-sm font-medium text-gray-500">
                            {item.titulo}
                        </p>

                        <h2 className="mt-1 text-3xl font-bold text-[#3B0A12]">
                            {carregando
                                ? "..."
                                : estatisticas[item.chave]}
                        </h2>
                    </article>
                );
            })}
        </section>
    );
}

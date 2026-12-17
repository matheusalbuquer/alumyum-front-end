
import {
    Activity,
    MessageCircle,
    ShoppingBag,
    Clock3,
} from "lucide-react";

function obterIcone(tipo = "") {
    const valor = tipo.toLowerCase();

    if (valor.includes("mensagem")) {
        return MessageCircle;
    }

    if (valor.includes("pedido")) {
        return ShoppingBag;
    }

    return Activity;
}

function formatarData(data) {
    if (!data) return "Data indisponível";

    const dataFormatada = new Date(data);

    if (Number.isNaN(dataFormatada.getTime())) {
        return "Data indisponível";
    }

    return dataFormatada.toLocaleString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
}

export default function AtividadesRecentes({
    atividades = [],
    carregando = false,
}) {
    return (
        <section className="rounded-xl border border-[#EEEEEE] bg-white p-5 sm:p-6">
            <div className="mb-5">
                <h2 className="font-['Poppins'] text-lg font-bold text-[#333]">
                    Atividades recentes
                </h2>

                <p className="mt-1 text-sm text-[#888]">
                    Acompanhe as últimas movimentações da sua loja.
                </p>
            </div>

            {carregando ? (
                <div className="space-y-4">
                    {[1, 2, 3, 4].map((item) => (
                        <div
                            key={item}
                            className="flex animate-pulse items-center gap-4"
                        >
                            <div className="h-11 w-11 rounded-full bg-gray-100" />

                            <div className="flex-1 space-y-2">
                                <div className="h-3 w-1/3 rounded bg-gray-100" />
                                <div className="h-3 w-2/3 rounded bg-gray-100" />
                            </div>
                        </div>
                    ))}
                </div>
            ) : atividades.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                    <Activity size={35} className="mb-3 text-gray-300" />

                    <p className="font-semibold text-[#555]">
                        Nenhuma atividade encontrada
                    </p>

                    <p className="mt-1 text-sm text-[#999]">
                        As movimentações da sua loja aparecerão aqui.
                    </p>
                </div>
            ) : (
                <div className="divide-y divide-[#EEEEEE]">
                    {atividades.map((atividade, index) => {
                        const Icone = obterIcone(atividade.tipo);

                        return (
                            <div
                                key={`${atividade.tipo}-${atividade.data}-${index}`}
                                className="flex items-start gap-4 py-4 first:pt-0 last:pb-0"
                            >
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FCEAE7]">
                                    <Icone
                                        size={20}
                                        className="text-[#B51B00]"
                                    />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <span className="text-sm font-semibold text-[#333]">
                                            {atividade.tipo || "Atividade"}
                                        </span>

                                        <span className="flex items-center gap-1 text-xs text-[#999]">
                                            <Clock3 size={13} />
                                            {formatarData(atividade.data)}
                                        </span>
                                    </div>

                                    <p className="mt-1 break-words text-sm text-[#666]">
                                        {atividade.descricao || "Sem descrição"}
                                    </p>

                                    {atividade.cliente && (
                                        <p className="mt-1 text-xs text-[#999]">
                                            Cliente: {atividade.cliente}
                                        </p>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </section>
    );
}

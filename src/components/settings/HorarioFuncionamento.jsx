
import React, { useEffect, useState } from "react";
import {
    Clock,
    Plus,
    Trash2,
    Save,
    LoaderCircle,
    CalendarDays,
    CheckCircle2,
    AlertCircle,
} from "lucide-react";

import {
    buscarHorarios,
    atualizarHorarios,
} from "../../services/horarioFuncionamentoService";

const diasSemana = [
    { id: "MONDAY", nome: "Segunda-feira", curto: "Seg" },
    { id: "TUESDAY", nome: "Terça-feira", curto: "Ter" },
    { id: "WEDNESDAY", nome: "Quarta-feira", curto: "Qua" },
    { id: "THURSDAY", nome: "Quinta-feira", curto: "Qui" },
    { id: "FRIDAY", nome: "Sexta-feira", curto: "Sex" },
    { id: "SATURDAY", nome: "Sábado", curto: "Sáb" },
    { id: "SUNDAY", nome: "Domingo", curto: "Dom" },
];

function criarPeriodo() {
    return {
        horaAbertura: "08:00:00",
        horaFechamento: "18:00:00",
    };
}

function criarDia(diaSemana) {
    return {
        diaSemana,
        periodos: [],
    };
}

function formatarHora(hora) {
    return hora ? hora.slice(0, 5) : "";
}

function normalizarHora(hora) {
    return hora.length === 5 ? `${hora}:00` : hora;
}

export default function HorarioFuncionamento() {
    const [horarios, setHorarios] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [salvando, setSalvando] = useState(false);
    const [erro, setErro] = useState("");
    const [sucesso, setSucesso] = useState(false);

    useEffect(() => {
        carregarHorarios();
    }, []);

    async function carregarHorarios() {
        try {
            setCarregando(true);
            setErro("");

            const data = await buscarHorarios();

            const dias = diasSemana.map((dia) => {
                const encontrado = data.horarios?.find(
                    (item) => item.diaSemana === dia.id
                );

                return {
                    diaSemana: dia.id,
                    periodos: (encontrado?.periodos || []).map((periodo) => ({
                        horaAbertura: formatarHora(periodo.horaAbertura),
                        horaFechamento: formatarHora(periodo.horaFechamento),
                    })),
                };
            });

            setHorarios(dias);
        } catch (error) {
            setErro(error.message || "Erro ao carregar os horários.");
        } finally {
            setCarregando(false);
        }
    }

    function atualizarDia(diaSemana, callback) {
        setHorarios((atuais) =>
            atuais.map((dia) =>
                dia.diaSemana === diaSemana
                    ? callback(dia)
                    : dia
            )
        );

        setSucesso(false);
    }

    function alternarDia(diaSemana) {
        atualizarDia(diaSemana, (dia) => ({
            ...dia,
            periodos: dia.periodos.length > 0
                ? []
                : [criarPeriodo()],
        }));
    }

    function adicionarPeriodo(diaSemana) {
        atualizarDia(diaSemana, (dia) => ({
            ...dia,
            periodos: [...dia.periodos, criarPeriodo()],
        }));
    }

    function removerPeriodo(diaSemana, index) {
        atualizarDia(diaSemana, (dia) => ({
            ...dia,
            periodos: dia.periodos.filter(
                (_, i) => i !== index
            ),
        }));
    }

    function alterarPeriodo(diaSemana, index, campo, valor) {
        atualizarDia(diaSemana, (dia) => ({
            ...dia,
            periodos: dia.periodos.map((periodo, i) =>
                i === index
                    ? { ...periodo, [campo]: valor }
                    : periodo
            ),
        }));
    }

    async function salvarHorarios() {
        try {
            setSalvando(true);
            setErro("");
            setSucesso(false);

            const payload = {
                horarios: horarios.map((dia) => ({
                    diaSemana: dia.diaSemana,
                    periodos: dia.periodos.map((periodo) => ({
                        horaAbertura: normalizarHora(periodo.horaAbertura),
                        horaFechamento: normalizarHora(periodo.horaFechamento),
                    })),
                })),
            };

            const data = await atualizarHorarios(payload.horarios);

            const diasAtualizados = diasSemana.map((dia) => {
                const encontrado = data.horarios?.find(
                    (item) => item.diaSemana === dia.id
                );

                return {
                    diaSemana: dia.id,
                    periodos: (encontrado?.periodos || []).map((periodo) => ({
                        horaAbertura: formatarHora(periodo.horaAbertura),
                        horaFechamento: formatarHora(periodo.horaFechamento),
                    })),
                };
            });

            setHorarios(diasAtualizados);
            setSucesso(true);
        } catch (error) {
            setErro(error.message || "Erro ao salvar os horários.");
        } finally {
            setSalvando(false);
        }
    }

    if (carregando) {
        return (
            <div className="flex min-h-64 items-center justify-center">
                <LoaderCircle className="animate-spin text-[#B83225]" size={28} />
            </div>
        );
    }

    return (
        <section className="space-y-6">

            {/* Cabeçalho */}
            <div>
                <div className="mb-2 flex items-center gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-[#B83225]">
                        <Clock size={20} />
                    </div>

                    <div>
                        <h2 className="text-lg font-semibold text-slate-800">
                            Horário de funcionamento
                        </h2>
                        <p className="text-sm text-slate-500">
                            Configure os dias e horários de atendimento da sua loja.
                        </p>
                    </div>
                </div>
            </div>

            {/* Mensagens */}
            {erro && (
                <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                    <AlertCircle size={18} />
                    {erro}
                </div>
            )}

            {sucesso && (
                <div className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-700">
                    <CheckCircle2 size={18} />
                    Horários atualizados com sucesso!
                </div>
            )}

            {/* Lista de dias */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">

                <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-5 py-4">
                    <CalendarDays size={18} className="text-slate-500" />
                    <span className="text-sm font-semibold text-slate-700">
                        Programação semanal
                    </span>
                </div>

                <div className="divide-y divide-slate-100">
                    {diasSemana.map((dia) => {
                        const configuracao = horarios.find(
                            (item) => item.diaSemana === dia.id
                        );

                        const aberto =
                            configuracao?.periodos?.length > 0;

                        return (
                            <div
                                key={dia.id}
                                className="p-5"
                            >
                                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">

                                    {/* Dia e status */}
                                    <div className="flex min-w-[190px] items-center justify-between gap-4 sm:pt-2">
                                        <div>
                                            <p className="font-semibold text-slate-800">
                                                {dia.nome}
                                            </p>

                                            <p className={`mt-1 text-xs font-medium ${
                                                aberto
                                                    ? "text-green-600"
                                                    : "text-slate-400"
                                            }`}>
                                                {aberto ? "Aberto" : "Fechado"}
                                            </p>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => alternarDia(dia.id)}
                                            aria-label={aberto ? `Fechar ${dia.nome}` : `Abrir ${dia.nome}`}
                                            aria-pressed={aberto}
                                            className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                                                aberto
                                                    ? "bg-[#B83225]"
                                                    : "bg-slate-300"
                                            }`}
                                        >
                                            <span
                                                className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${
                                                    aberto
                                                        ? "left-6"
                                                        : "left-1"
                                                }`}
                                            />
                                        </button>
                                    </div>

                                    {/* Períodos */}
                                    <div className="min-w-0 flex-1 space-y-3">

                                        {!aberto && (
                                            <div className="rounded-lg bg-slate-50 px-4 py-3 text-sm text-slate-400">
                                                Loja fechada neste dia.
                                            </div>
                                        )}

                                        {configuracao?.periodos.map(
                                            (periodo, index) => (
                                                <div
                                                    key={index}
                                                    className="flex flex-wrap items-center gap-2"
                                                >
                                                    <div className="flex flex-1 items-center gap-2">
                                                        <input
                                                            type="time"
                                                            value={periodo.horaAbertura}
                                                            onChange={(e) =>
                                                                alterarPeriodo(
                                                                    dia.id,
                                                                    index,
                                                                    "horaAbertura",
                                                                    e.target.value
                                                                )
                                                            }
                                                            className="h-11 min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-[#B83225] focus:ring-2 focus:ring-red-100"
                                                        />

                                                        <span className="text-xs text-slate-400">
                                                            até
                                                        </span>

                                                        <input
                                                            type="time"
                                                            value={periodo.horaFechamento}
                                                            onChange={(e) =>
                                                                alterarPeriodo(
                                                                    dia.id,
                                                                    index,
                                                                    "horaFechamento",
                                                                    e.target.value
                                                                )
                                                            }
                                                            className="h-11 min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-[#B83225] focus:ring-2 focus:ring-red-100"
                                                        />
                                                    </div>

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            removerPeriodo(
                                                                dia.id,
                                                                index
                                                            )
                                                        }
                                                        className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-400 transition hover:bg-red-50 hover:text-[#B83225]"
                                                        title="Remover período"
                                                    >
                                                        <Trash2 size={17} />
                                                    </button>
                                                </div>
                                            )
                                        )}

                                        {aberto && (
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    adicionarPeriodo(dia.id)
                                                }
                                                className="inline-flex items-center gap-2 text-sm font-semibold text-[#B83225] transition hover:text-red-800"
                                            >
                                                <Plus size={17} />
                                                Adicionar período
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Ação de salvar */}
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-slate-400">
                    As alterações serão aplicadas à programação semanal da loja.
                </p>

                <button
                    type="button"
                    onClick={salvarHorarios}
                    disabled={salvando}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#B83225] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#98291F] disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {salvando ? (
                        <LoaderCircle size={18} className="animate-spin" />
                    ) : (
                        <Save size={18} />
                    )}

                    {salvando ? "Salvando..." : "Salvar horários"}
                </button>
            </div>
        </section>
    );
}


import { useEffect, useState } from "react";
import { Package, Save, LoaderCircle, CheckCircle2, AlertCircle } from "lucide-react";
import { api } from "../../services/api";

const embalagemInicial = {
    altura: "",
    largura: "",
    comprimento: "",
    peso: "",
};

export default function EmbalagemNacional() {
    const [embalagem, setEmbalagem] = useState(embalagemInicial);
    const [carregando, setCarregando] = useState(true);
    const [salvando, setSalvando] = useState(false);
    const [mensagem, setMensagem] = useState(null);

    useEffect(() => {
        async function carregarEmbalagem() {
            try {
                setCarregando(true);

                const resposta = await api("/api/fretes/embalagem");

                // Se ainda não existe embalagem, mantém o formulário vazio.
                if (resposta.status === 404) return;

                if (!resposta.ok) {
                    throw new Error("Não foi possível carregar a embalagem.");
                }

                const dados = await resposta.json();

                setEmbalagem({
                    altura: dados.altura ?? "",
                    largura: dados.largura ?? "",
                    comprimento: dados.comprimento ?? "",
                    peso: dados.peso ?? "",
                });
            } catch (error) {
                setMensagem({
                    tipo: "erro",
                    texto: error.message || "Erro ao carregar embalagem.",
                });
            } finally {
                setCarregando(false);
            }
        }

        carregarEmbalagem();
    }, []);

    function alterarCampo(campo, valor) {
        setEmbalagem((atual) => ({
            ...atual,
            [campo]: valor,
        }));

        setMensagem(null);
    }

    async function salvarEmbalagem() {
        setMensagem(null);

        const campos = [
            ["altura", "Altura"],
            ["largura", "Largura"],
            ["comprimento", "Comprimento"],
            ["peso", "Peso"],
        ];

        for (const [campo, nome] of campos) {
            const valor = Number(embalagem[campo]);

            if (!embalagem[campo] || !Number.isFinite(valor) || valor <= 0) {
                setMensagem({
                    tipo: "erro",
                    texto: `Informe um valor válido para ${nome}.`,
                });
                return;
            }
        }

        const payload = {
            altura: Number(embalagem.altura),
            largura: Number(embalagem.largura),
            comprimento: Number(embalagem.comprimento),
            peso: Number(embalagem.peso),
        };

        try {
            setSalvando(true);

            const resposta = await api("/api/fretes/embalagem", {
                method: "PUT",
                body: JSON.stringify(payload),
            });

            const dados = await resposta.json().catch(() => null);

            if (!resposta.ok) {
                throw new Error(
                    dados?.message ||
                    dados?.mensagem ||
                    "Não foi possível salvar a embalagem."
                );
            }

            setEmbalagem({
                altura: dados.altura ?? payload.altura,
                largura: dados.largura ?? payload.largura,
                comprimento: dados.comprimento ?? payload.comprimento,
                peso: dados.peso ?? payload.peso,
            });

            setMensagem({
                tipo: "sucesso",
                texto: "Embalagem salva com sucesso!",
            });
        } catch (error) {
            setMensagem({
                tipo: "erro",
                texto: error.message || "Erro ao salvar embalagem.",
            });
        } finally {
            setSalvando(false);
        }
    }

    const campos = [
        { nome: "altura", label: "Altura", unidade: "cm" },
        { nome: "largura", label: "Largura", unidade: "cm" },
        { nome: "comprimento", label: "Comprimento", unidade: "cm" },
        { nome: "peso", label: "Peso", unidade: "kg", step: "0.001" },
    ];

    return (
        <div className="mt-5 rounded-xl border border-gray-200 bg-white p-5">
            <div className="mb-5 flex items-center gap-3">
                <div className="rounded-xl bg-orange-50 p-3 text-[#A51E0D]">
                    <Package size={23} />
                </div>

                <div>
                    <h3 className="font-bold text-gray-900">
                        Dimensões da embalagem
                    </h3>
                    <p className="text-sm text-gray-500">
                        Informe as medidas da embalagem utilizada nos envios.
                    </p>
                </div>
            </div>

            {carregando ? (
                <div className="flex items-center justify-center gap-2 py-8 text-sm text-gray-500">
                    <LoaderCircle size={20} className="animate-spin" />
                    Carregando configuração...
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {campos.map((campo) => (
                            <div key={campo.nome}>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    {campo.label}
                                </label>

                                <div className="relative">
                                    <input
                                        type="number"
                                        min="0.001"
                                        step={campo.step || "0.01"}
                                        value={embalagem[campo.nome]}
                                        onChange={(e) =>
                                            alterarCampo(campo.nome, e.target.value)
                                        }
                                        placeholder="0,00"
                                        className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 pr-14 text-sm outline-none transition focus:border-[#A51E0D] focus:bg-white"
                                    />

                                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-400">
                                        {campo.unidade}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-5 rounded-lg bg-blue-50 p-4 text-sm text-blue-800">
                        <strong>Importante:</strong> essas medidas serão utilizadas
                        como referência para calcular o frete dos pedidos nacionais.
                    </div>

                    {mensagem && (
                        <div className={`mt-4 flex items-center gap-2 rounded-lg p-3 text-sm ${
                            mensagem.tipo === "sucesso"
                                ? "bg-green-50 text-green-700"
                                : "bg-red-50 text-red-700"
                        }`}>
                            {mensagem.tipo === "sucesso"
                                ? <CheckCircle2 size={18} />
                                : <AlertCircle size={18} />
                            }
                            {mensagem.texto}
                        </div>
                    )}

                    <div className="mt-5 flex justify-end">
                        <button
                            type="button"
                            onClick={salvarEmbalagem}
                            disabled={salvando}
                            className="flex items-center justify-center gap-2 rounded-lg bg-[#A51E0D] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#861808] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {salvando ? (
                                <>
                                    <LoaderCircle size={18} className="animate-spin" />
                                    Salvando...
                                </>
                            ) : (
                                <>
                                    <Save size={18} />
                                    Salvar embalagem
                                </>
                            )}
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}

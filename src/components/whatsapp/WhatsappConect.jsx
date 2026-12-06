
import React, { useState, useEffect } from "react";
import {
    QrCode,
    RefreshCw,
    Smartphone,
    LoaderCircle,
    CheckCircle2
} from "lucide-react";

import evolutionService from "../../services/evolutionService";

function WhatsappConect() {
    const [qrCode, setQrCode] = useState(null);
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState("disconnected");
    const [erro, setErro] = useState("");

    // Interpreta o status retornado pelo nosso backend
    const obterEstado = (response) => {
        const estado =
            response?.status ||
            response?.instance?.state ||
            response?.state;

        switch (String(estado || "").toUpperCase()) {
            case "CONECTADO":
            case "OPEN":
                return "connected";

            case "CONNECTING":
                return "connecting";

            case "NAO_CONFIGURADO":
            case "DESCONECTADO":
            case "CLOSE":
                return "disconnected";

            case "ERRO":
                return "error";

            default:
                return "disconnected";
        }
    };

    // Consulta o status da loja autenticada
    const consultarStatus = async () => {
        try {
            const response =
                await evolutionService.consultarStatusMinhaLoja();

            const estado = obterEstado(response);

            setStatus(estado);

            if (estado === "connected") {
                setQrCode(null);
                setErro("");
            }

            return estado;
        } catch (error) {
            console.error("Erro ao consultar WhatsApp:", error);
            return null;
        }
    };

    // Consulta a conexão ao abrir a tela
    useEffect(() => {
        consultarStatus();
    }, []);

    // Atualiza o status enquanto aguarda a leitura do QR Code
    useEffect(() => {
        if (status !== "connecting") return;

        let ativo = true;
        let verificando = false;

        const intervalo = setInterval(async () => {
            if (verificando) return;

            verificando = true;

            try {
                const response =
                    await evolutionService.consultarStatusMinhaLoja();

                if (!ativo) return;

                const estado = obterEstado(response);

                if (estado === "connected") {
                    setStatus("connected");
                    setQrCode(null);
                    setErro("");
                } else if (estado === "disconnected" || estado === "error") {
                    setStatus(estado);
                }
            } catch (error) {
                console.error("Erro ao atualizar conexão:", error);
            } finally {
                verificando = false;
            }
        }, 3000);

        return () => {
            ativo = false;
            clearInterval(intervalo);
        };
    }, [status]);

    // Solicita a conexão da loja autenticada
    const conectarWhatsapp = async () => {
        try {
            setLoading(true);
            setErro("");

            const response =
                await evolutionService.conectarMinhaLoja();

            const estado = obterEstado(response);

            if (estado === "connected") {
                setQrCode(null);
                setStatus("connected");
                return;
            }

            const base64 =
                response?.base64 ||
                response?.qrcode?.base64 ||
                response?.data?.base64 ||
                response?.data?.qrcode?.base64;

            if (!base64) {
                throw new Error(
                    "O backend não retornou o QR Code. Tente novamente."
                );
            }

            setQrCode(
                base64.startsWith("data:")
                    ? base64
                    : `data:image/png;base64,${base64}`
            );

            setStatus("connecting");
        } catch (error) {
            console.error("Erro ao conectar WhatsApp:", error);

            setQrCode(null);
            setStatus("disconnected");

            setErro(
                error.response?.data?.message ||
                error.message ||
                "Não foi possível conectar o WhatsApp."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex mt-8 flex-col items-center justify-center">
            <div className="bg-bege flex flex-col items-center justify-center gap-4 rounded-lg p-6 w-full max-w-sm min-h-80 shadow-sm">

                {status === "connected" ? (
                    <>
                        <div className="flex items-center justify-center text-green-600 rounded-full border border-green-600 p-4">
                            <CheckCircle2 size={48} />
                        </div>

                        <p className="text-sm font-semibold font-['Poppins'] text-marrom-2">
                            WhatsApp conectado!
                        </p>

                        <div className="flex items-center gap-2 text-sm text-green-700">
                            <span className="w-2 h-2 rounded-full bg-green-500" />
                            Conexão ativa
                        </div>

                        <button
                            onClick={consultarStatus}
                            className="flex items-center gap-2 font-medium font-['Poppins'] bg-temp text-white hover:bg-temp-1 py-2 px-5 rounded-lg"
                        >
                            <RefreshCw size={16} />
                            Atualizar status
                        </button>
                    </>
                ) : qrCode ? (
                    <>
                        <div className="bg-white p-3 rounded-xl">
                            <img
                                src={qrCode}
                                alt="QR Code WhatsApp"
                                className="w-64 h-64 object-contain"
                            />
                        </div>

                        <p className="text-sm font-semibold font-['Poppins'] text-marrom-2 text-center">
                            Escaneie o QR Code com seu WhatsApp
                        </p>

                        <div className="flex items-center gap-2 text-sm text-yellow-700">
                            <Smartphone size={17} />
                            Aguardando conexão...
                        </div>

                        <button
                            onClick={conectarWhatsapp}
                            disabled={loading}
                            className="flex items-center gap-2 font-medium font-['Poppins'] bg-temp text-white hover:bg-temp-1 py-2 px-5 rounded-lg disabled:opacity-50"
                        >
                            {loading ? (
                                <LoaderCircle size={16} className="animate-spin" />
                            ) : (
                                <RefreshCw size={16} />
                            )}
                            Gerar novo QR Code
                        </button>
                    </>
                ) : loading ? (
                    <>
                        <LoaderCircle
                            size={48}
                            className="animate-spin text-temp-1"
                        />
                        <p className="text-sm font-semibold font-['Poppins'] text-marrom-2">
                            Gerando QR Code...
                        </p>
                    </>
                ) : (
                    <>
                        <div className="flex items-center justify-center text-temp-1 rounded-full border border-temp-1 p-4">
                            <QrCode size={48} />
                        </div>

                        <p className="text-sm font-semibold font-['Poppins'] text-marrom-2">
                            WhatsApp desconectado
                        </p>

                        <button
                            onClick={conectarWhatsapp}
                            disabled={loading}
                            className="font-medium font-['Poppins'] bg-temp text-white hover:bg-temp-1 py-2 px-5 rounded-lg disabled:opacity-50"
                        >
                            Conectar WhatsApp
                        </button>
                    </>
                )}

                {erro && (
                    <p className="text-sm text-red-600 text-center">
                        {erro}
                    </p>
                )}
            </div>
        </div>
    );
}

export default WhatsappConect;

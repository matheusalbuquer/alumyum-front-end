
import React, { useState } from "react";
import {
    QrCode,
    RefreshCw,
    Smartphone,
    LoaderCircle
} from "lucide-react";

import evolutionService from "../../services/evolutionService";

function WhatsappConect() {

    const [qrCode, setQrCode] = useState(null);
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState("disconnected");
    const [erro, setErro] = useState("");

    // Instância temporária da Loja ID 4
    const INSTANCE_NAME = "cabide_loja_3";

    const conectarWhatsapp = async () => {
        try {
            setLoading(true);
            setErro("");

            const response =
                await evolutionService.conectarInstancia(INSTANCE_NAME);

            const base64 = response?.base64;

            if (!base64) {
                throw new Error(
                    "QR Code não encontrado na resposta da Evolution API."
                );
            }

            setQrCode(base64);
            setStatus("connecting");

        } catch (error) {
            console.error("Erro ao conectar WhatsApp:", error);

            setErro(
                error.response?.data?.message ||
                error.message ||
                "Não foi possível gerar o QR Code."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex mt-8 flex-col items-center justify-center">

            <div className="bg-bege flex flex-col items-center justify-center gap-4 rounded-lg p-6 w-full max-w-sm min-h-80 shadow-sm">

                {qrCode ? (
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
                            className="flex items-center gap-2 font-medium font-['Poppins'] bg-temp text-white hover:bg-temp-1 py-2 px-5 cursor-pointer rounded-lg disabled:opacity-50"
                        >
                            {loading ? (
                                <LoaderCircle
                                    size={16}
                                    className="animate-spin"
                                />
                            ) : (
                                <RefreshCw size={16} />
                            )}

                            Gerar novo QR Code
                        </button>
                    </>
                ) : (
                    <>
                        <div className="flex items-center justify-center text-temp-1 rounded-full border border-temp-1 p-4">

                            {loading ? (
                                <LoaderCircle
                                    size={48}
                                    className="animate-spin"
                                />
                            ) : (
                                <QrCode size={48} />
                            )}

                        </div>

                        <p className="text-sm font-semibold font-['Poppins'] text-marrom-2 capitalize">
                            WhatsApp desconectado
                        </p>

                        <button
                            onClick={conectarWhatsapp}
                            disabled={loading}
                            className="font-medium font-['Poppins'] bg-temp text-white hover:bg-temp-1 py-2 px-5 cursor-pointer rounded-lg disabled:opacity-50"
                        >
                            {loading
                                ? "Gerando QR Code..."
                                : "Conectar WhatsApp"}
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

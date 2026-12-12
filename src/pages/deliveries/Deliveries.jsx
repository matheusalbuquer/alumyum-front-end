
import { useState } from "react";

import Sidebar from "../../components/sidebar/Sidebar";
import DeliveryMap from "../../components/deliveries/DeliveryMap";
import RegioesEntrega from "../../components/deliveries/RegioesEntrega";
import EmbalagemNacional from "../../components/deliveries/EmbalagemNacional";

import {
    Truck,
    MapPin,
    TrendingUp,
    Plus,
    Package,
    MapPinned,
    ArrowRight,
    Globe,
} from "lucide-react";

const recursos = [
    {
        titulo: "Entrega por distância",
        detalhe: "Defina o frete conforme os quilômetros percorridos.",
        icon: Truck,
    },
    {
        titulo: "Entrega por região",
        detalhe: "Configure bairros, cidades e faixas de CEP.",
        icon: MapPin,
    },
    {
        titulo: "Frete personalizado",
        detalhe: "Defina valores e prazos para cada localidade.",
        icon: TrendingUp,
    },
];

export default function Deliveries() {
    const [modalidade, setModalidade] = useState("local");

    function irParaRegioes() {
        document.getElementById("entregas-regioes")?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    }

    return (
        <div className="flex h-screen bg-white">
            <Sidebar />

            <main className="min-w-0 flex-1 overflow-y-auto p-6 md:p-8">
                <div className="mx-auto max-w-7xl space-y-7">

                    {/* CABEÇALHO */}
                    <header className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <h1 className="text-2xl font-extrabold text-[#A51E0D]">
                                Entregas
                            </h1>

                            <p className="mt-1 text-sm text-gray-500">
                                Gerencie suas entregas e opções de envio.
                            </p>
                        </div>

                        {modalidade === "local" && (
                            <button
                                type="button"
                                onClick={irParaRegioes}
                                className="flex items-center gap-2 rounded-lg bg-[#A51E0D] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#861808]"
                            >
                                <Plus size={18} />
                                Nova região
                            </button>
                        )}
                    </header>

                    {/* SELETOR DE MODALIDADE */}
                    <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                        <button
                            type="button"
                            onClick={() => setModalidade("local")}
                            className={`flex items-center gap-4 rounded-xl border-2 p-5 text-left transition ${
                                modalidade === "local"
                                    ? "border-[#A51E0D] bg-[#FFF5F2]"
                                    : "border-gray-200 bg-white hover:border-[#E8B8AD]"
                            }`}
                        >
                            <div className={`rounded-xl p-3 ${
                                modalidade === "local"
                                    ? "bg-[#A51E0D] text-white"
                                    : "bg-orange-50 text-[#A51E0D]"
                            }`}>
                                <MapPin size={25} />
                            </div>

                            <div>
                                <h2 className="font-bold text-gray-900">
                                    Entrega local
                                </h2>
                                <p className="mt-1 text-xs text-gray-500">
                                    Áreas, distâncias e fretes da sua região.
                                </p>
                            </div>
                        </button>

                        <button
                            type="button"
                            onClick={() => setModalidade("nacional")}
                            className={`flex items-center gap-4 rounded-xl border-2 p-5 text-left transition ${
                                modalidade === "nacional"
                                    ? "border-[#A51E0D] bg-[#FFF5F2]"
                                    : "border-gray-200 bg-white hover:border-[#E8B8AD]"
                            }`}
                        >
                            <div className={`rounded-xl p-3 ${
                                modalidade === "nacional"
                                    ? "bg-[#A51E0D] text-white"
                                    : "bg-orange-50 text-[#A51E0D]"
                            }`}>
                                <Truck size={25} />
                            </div>

                            <div>
                                <h2 className="font-bold text-gray-900">
                                    Envios nacionais
                                </h2>
                                <p className="mt-1 text-xs text-gray-500">
                                    SuperFrete e transportadoras para todo o Brasil.
                                </p>
                            </div>
                        </button>
                    </section>

                    {/* CONTEÚDO: ENTREGA LOCAL */}
                    {modalidade === "local" && (
                        <>
                            <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
                                {recursos.map((item) => {
                                    const Icon = item.icon;

                                    return (
                                        <div
                                            key={item.titulo}
                                            className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm"
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="rounded-full bg-orange-50 p-3 text-[#B42318]">
                                                    <Icon size={22} />
                                                </div>

                                                <h2 className="font-bold text-gray-800">
                                                    {item.titulo}
                                                </h2>
                                            </div>

                                            <p className="mt-3 text-sm text-gray-500">
                                                {item.detalhe}
                                            </p>
                                        </div>
                                    );
                                })}
                            </section>

                            <section className="space-y-4">
                                <div>
                                    <h2 className="text-lg font-bold text-gray-800">
                                        Entrega por distância
                                    </h2>

                                    <p className="text-sm text-gray-500">
                                        Configure o centro de distribuição e as taxas
                                        conforme a distância da sua loja.
                                    </p>
                                </div>

                                <DeliveryMap />
                            </section>

                            <section
                                id="entregas-regioes"
                                className="scroll-mt-8 space-y-4"
                            >
                                <div>
                                    <h2 className="text-lg font-bold text-gray-800">
                                        Entrega por região
                                    </h2>

                                    <p className="text-sm text-gray-500">
                                        Cadastre bairros, cidades e faixas de CEP
                                        com valores e prazos específicos.
                                    </p>
                                </div>

                                <RegioesEntrega />
                            </section>
                        </>
                    )}

                    {/* CONTEÚDO: ENVIOS NACIONAIS */}
                    {modalidade === "nacional" && (
                        <section className="space-y-6">

                            <div>
                                <h2 className="text-lg font-bold text-gray-800">
                                    Envios para todo o Brasil
                                </h2>

                                <p className="text-sm text-gray-500">
                                    Configure os dados necessários para calcular
                                    o frete dos pedidos da sua loja.
                                </p>
                            </div>

                            {/* INTEGRAÇÃO */}
                            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                                <div className="flex flex-wrap items-center justify-between gap-4">
                                    <div className="flex items-center gap-3">
                                        <div className="rounded-xl bg-green-50 p-3 text-green-700">
                                            <Globe size={25} />
                                        </div>

                                        <div>
                                            <h3 className="font-bold text-gray-900">
                                                Integração SuperFrete
                                            </h3>
                                            <p className="mt-1 text-sm text-gray-500">
                                                Serviço de cotação de fretes nacionais.
                                            </p>
                                        </div>
                                    </div>

                                    <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                                        Integração Cabide
                                    </span>
                                </div>
                            </div>

                            {/* ORIGEM */}
                            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                                <div className="flex items-center gap-3">
                                    <div className="rounded-xl bg-orange-50 p-3 text-[#A51E0D]">
                                        <MapPinned size={23} />
                                    </div>

                                    <div>
                                        <h3 className="font-bold text-gray-900">
                                            Endereço de origem
                                        </h3>
                                        <p className="mt-1 text-sm text-gray-500">
                                            Utilizaremos o endereço principal cadastrado
                                            na sua loja.
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-4 rounded-lg bg-gray-50 p-4 text-sm text-gray-600">
                                    <p className="font-medium text-gray-800">
                                        Endereço da loja
                                    </p>
                                    <p className="mt-1">
                                        O endereço será carregado automaticamente
                                        do cadastro da sua empresa.
                                    </p>
                                </div>
                            </div>

                           {/* EMBALAGEM */}
                            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

                                <div className="flex items-center gap-3">
                                    <div className="rounded-xl bg-orange-50 p-3 text-[#A51E0D]">
                                        <Package size={24} />
                                    </div>

                                    <div>
                                        <h3 className="font-bold text-gray-900">
                                            Embalagem para envio
                                        </h3>

                                        <p className="mt-1 text-sm text-gray-500">
                                            Configure as dimensões e o peso padrão das encomendas.
                                        </p>
                                    </div>
                                </div>

                                <EmbalagemNacional />

                            </div>

                            {/* INFORMAÇÃO */}
                            <div className="flex gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
                                <Truck className="mt-0.5 shrink-0 text-blue-700" size={20} />

                                <div>
                                    <h3 className="text-sm font-semibold text-blue-900">
                                        Como funciona?
                                    </h3>
                                    <p className="mt-1 text-sm text-blue-800">
                                        O cliente informa o CEP na vitrine e a Cabide
                                        consulta as opções de frete disponíveis.
                                        A loja continua responsável por combinar
                                        o pagamento e o envio com o cliente.
                                    </p>
                                </div>
                            </div>

                        </section>
                    )}
                </div>
            </main>
        </div>
    );
}

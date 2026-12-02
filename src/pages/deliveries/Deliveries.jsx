
import Sidebar from "../../components/sidebar/Sidebar";
import DeliveryMap from "../../components/deliveries/DeliveryMap";
import RegioesEntrega from "../../components/deliveries/RegioesEntrega";

import {
    Truck,
    MapPin,
    TrendingUp,
    Plus
} from "lucide-react";

const recursos = [
    {
        titulo: "Entrega por distância",
        detalhe: "Defina o frete conforme os quilômetros percorridos.",
        icon: Truck
    },
    {
        titulo: "Entrega por região",
        detalhe: "Configure bairros, cidades e faixas de CEP.",
        icon: MapPin
    },
    {
        titulo: "Frete personalizado",
        detalhe: "Defina valores e prazos para cada localidade.",
        icon: TrendingUp
    }
];

export default function Deliveries() {
    function irParaRegioes() {
        document.getElementById("entregas-regioes")?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    return (
        <div className="flex h-screen bg-white">

            <Sidebar />

            <main className="min-w-0 flex-1 overflow-y-auto p-6 md:p-8">

                <div className="mx-auto max-w-7xl space-y-8">

                    {/* CABEÇALHO */}
                    <header className="flex flex-wrap items-center justify-between gap-4">

                        <div>
                            <h1 className="text-2xl font-extrabold text-[#A51E0D]">
                                Entregas
                            </h1>

                            <p className="mt-1 text-sm text-gray-500">
                                Gerencie suas áreas de entrega, valores e prazos.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={irParaRegioes}
                            className="flex items-center gap-2 rounded-lg bg-[#A51E0D] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#861808]"
                        >
                            <Plus size={18} />
                            Nova região
                        </button>

                    </header>

                    {/* RECURSOS */}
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

                    {/* ENTREGA POR DISTÂNCIA */}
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

                    {/* ENTREGA POR REGIÃO */}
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

                </div>

            </main>

        </div>
    );
}

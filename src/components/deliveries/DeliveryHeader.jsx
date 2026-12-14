import { React, useState } from 'react'
import { Plus, Pin } from "lucide-react"

export default function DeliveryHeader() {
    const [modalidade, setModalidade] = useState("local");
    function irParaRegioes() {
        document.getElementById("entregas-regioes")?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    }
    return (

        <header className="font-['Poppins'] flex flex-wrap items-center justify-between gap-4">
            {/* CABEÇALHO */}
            <div>
                <h1 className="text-2xl font-bold text-[#A51E0D]">
                    Entregas
                </h1>

                <p className="mt-1 text-sm font-semibold text-gray-500">
                    Gerencie suas entregas e opções de envio.
                </p>
            </div>

            {modalidade === "local" && (
                <button
                    type="button"
                    onClick={irParaRegioes} as
                    className="cursor-pointer flex items-center gap-2 rounded-lg bg-bege px-4 py-3 text-sm font-semibold text-temp-1 transition hover:bg-temp-1 hover:text-white"
                >
                    <Pin size={24} />
                    Nova região
                </button>
            )}
        </header>


    )
}


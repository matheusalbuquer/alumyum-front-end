import { useState, useEffect } from "react";
import { Camera } from "lucide-react";
function IaForm() {

    const [previewImagem] = useState("");
    useEffect(() => {
        return () => {
            if (previewImagem) {
                URL.revokeObjectURL(previewImagem);
            }
        };
    }, [previewImagem]);

    const campoClass =
        "w-full rounded-lg   cursor-pointer  bg-bege px-4 py-3 text-sm text-marrom-1 placeholder-marrom-1 outline-none transition focus:ring-2 focus:ring-temp-";

    const labelClass =
        "mb-2 block text-sm font-semibold text-temp-marrom-1";
    return (
        <div className="mt-5">
            <form className="space-y-5 rounded-xl border border-[#F0E5E1] bg-white p-6 font-['Poppins']"
            >
                <div>
                    <h2 className="text-xl font-semibold text-temp-1">
                        Cadastrar seu Bot
                    </h2>
                    <p className="mt-1 text-sm font-semibold text-marrom-1">
                        Defina o comportamento e as características do assistente.
                    </p>
                </div>


                {/*Nome*/}
                <div>
                    <label htmlFor="nome" className={labelClass}>
                        Nome do Bot
                    </label>
                    <input type="text"
                        placeholder="Ex.: Assistente de vendas"
                        id="nome"
                        className={campoClass}
                    />
                </div>

                {/*Mensagem Inicial*/}
                <div>
                    <label htmlFor="mensagemInicial" className={labelClass}>
                        Mensagem inicial
                    </label>
                    <textarea
                        id="mensagemInicial"
                        className={campoClass}
                        placeholder="Ex.: Olá! Sou seu assistente virtual. Como posso ajudar?"
                        rows={3}
                    />
                </div>

                {/*Estilo de mensagem*/}
                <div>
                    <label htmlFor="estiloMensagem" className={labelClass}>
                        Estilo de mensagem
                    </label>
                    <select name="" id="estiloMensagem" className={campoClass}>
                        <option>Selecione um estilo</option>
                        <option>Formal</option>
                        <option>Informal</option>
                        <option>Neutro</option>

                    </select>

                </div>
            </form>
        </div>
    )
}

export default IaForm

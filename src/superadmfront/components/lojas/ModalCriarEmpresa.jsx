
import { useState } from "react";
import { X, Store, UserPlus, Loader2 } from "lucide-react";
import { criarEmpresa } from "../../../services/superAdminService";

export default function ModalCriarEmpresa({ onClose, onSucesso }) {
    const [form, setForm] = useState({
        nome: "",
        email: "",
        senha: "",
        nomeLoja: "",
        documento: "",
    });

    const [carregando, setCarregando] = useState(false);
    const [erro, setErro] = useState("");

    function atualizarCampo(e) {
        const { name, value } = e.target;

        setForm((anterior) => ({
            ...anterior,
            [name]: value,
        }));
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setErro("");

        try {
            setCarregando(true);

            const resposta = await criarEmpresa({
                nome: form.nome.trim(),
                email: form.email.trim(),
                senha: form.senha,
                nomeLoja: form.nomeLoja.trim(),
                documento: form.documento.trim(),
            });

            onSucesso(resposta);
            onClose();
        } catch (error) {
            setErro(error.message || "Não foi possível cadastrar a empresa.");
        } finally {
            setCarregando(false);
        }
    }

    const campos = [
        {
            label: "Nome do administrador",
            name: "nome",
            placeholder: "Ex.: Matheus",
            type: "text",
        },
        {
            label: "E-mail de acesso",
            name: "email",
            placeholder: "administrador@email.com",
            type: "email",
        },
        {
            label: "Senha inicial",
            name: "senha",
            placeholder: "Crie uma senha segura",
            type: "password",
        },
        {
            label: "Nome da empresa / loja",
            name: "nomeLoja",
            placeholder: "Ex.: Cabide Store",
            type: "text",
        },
        {
            label: "Documento",
            name: "documento",
            placeholder: "CNPJ ou documento da empresa",
            type: "text",
        },
    ];

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget && !carregando) onClose();
            }}
        >
            <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl">

                <div className="flex items-center justify-between border-b border-[#F0E5E2] p-6">
                    <div>
                        <div className="flex items-center gap-2">
                            <Store className="text-[#E8301F]" size={22} />
                            <h2 className="text-xl font-bold text-[#3B0A12]">
                                Nova empresa
                            </h2>
                        </div>

                        <p className="mt-1 text-sm text-gray-500">
                            Cadastre uma loja e seu administrador.
                        </p>
                    </div>

                    <button
                        type="button"
                        disabled={carregando}
                        onClick={onClose}
                        className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                    >
                        <X size={21} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5 p-6">

                    <div>
                        <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-[#3B0A12]">
                            <UserPlus size={17} className="text-[#E8301F]" />
                            Dados do administrador
                        </h3>

                        <div className="space-y-4">
                            {campos.slice(0, 3).map((campo) => (
                                <div key={campo.name}>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        {campo.label}
                                    </label>

                                    <input
                                        type={campo.type}
                                        name={campo.name}
                                        value={form[campo.name]}
                                        onChange={atualizarCampo}
                                        placeholder={campo.placeholder}
                                        required
                                        minLength={campo.name === "senha" ? 12 : undefined}
                                        autoComplete="off"
                                        className="w-full rounded-xl border border-[#EDE5E5] px-4 py-3 text-sm outline-none transition focus:border-[#E8301F] focus:ring-2 focus:ring-[#E8301F]/10"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="border-t border-[#F0E5E2] pt-5">
                        <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-[#3B0A12]">
                            <Store size={17} className="text-[#E8301F]" />
                            Dados da empresa
                        </h3>

                        <div className="space-y-4">
                            {campos.slice(3).map((campo) => (
                                <div key={campo.name}>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        {campo.label}
                                    </label>

                                    <input
                                        type={campo.type}
                                        name={campo.name}
                                        value={form[campo.name]}
                                        onChange={atualizarCampo}
                                        placeholder={campo.placeholder}
                                        required
                                        className="w-full rounded-xl border border-[#EDE5E5] px-4 py-3 text-sm outline-none transition focus:border-[#E8301F] focus:ring-2 focus:ring-[#E8301F]/10"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {erro && (
                        <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                            {erro}
                        </div>
                    )}

                    <div className="flex flex-col-reverse gap-3 border-t border-[#F0E5E2] pt-5 sm:flex-row sm:justify-end">
                        <button
                            type="button"
                            disabled={carregando}
                            onClick={onClose}
                            className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                        >
                            Cancelar
                        </button>

                        <button
                            type="submit"
                            disabled={carregando}
                            className="flex items-center justify-center gap-2 rounded-xl bg-[#E8301F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#C92518] disabled:opacity-60"
                        >
                            {carregando ? (
                                <>
                                    <Loader2 size={17} className="animate-spin" />
                                    Cadastrando...
                                </>
                            ) : (
                                "Cadastrar empresa"
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

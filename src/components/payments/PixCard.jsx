
import { QrCode, KeyRound, UserRound, ShieldCheck } from "lucide-react";

const inputClass =
    "w-full rounded-xl border border-[#E9DED7] bg-white px-4 py-3 text-sm text-[#321D15] outline-none transition placeholder:text-[#B8AAA2] focus:border-[#A83216] focus:ring-2 focus:ring-[#A83216]/10";

export default function PixCard({ config, onChange }) {
    const atualizar = (campo, valor) => {
        onChange({ ...config, [campo]: valor });
    };

    return (
        <section className="rounded-2xl border border-[#EFE6E0] bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-6 flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F8EEE8] text-[#A83216]">
                        <QrCode size={22} />
                    </div>

                    <div>
                        <h2 className="text-base font-semibold text-[#321D15]">
                            Recebimento via PIX
                        </h2>
                        <p className="mt-1 text-xs text-[#96877F]">
                            Configure os dados para receber pagamentos.
                        </p>
                    </div>
                </div>

                <label className="flex cursor-pointer items-center gap-2">
                    <span className="text-xs font-medium text-[#75665E]">
                        {config.pixAtivo ? "Ativo" : "Inativo"}
                    </span>

                    <input
                        type="checkbox"
                        checked={!!config.pixAtivo}
                        onChange={(e) => atualizar("pixAtivo", e.target.checked)}
                        className="peer sr-only"
                    />

                    <span className="relative h-6 w-11 rounded-full bg-[#DED5CF] transition peer-checked:bg-[#A83216] after:absolute after:left-1 after:top-1 after:h-4 after:w-4 after:rounded-full after:bg-white after:transition-all peer-checked:after:translate-x-5" />
                </label>
            </div>

            {config.pixAtivo && (
                <div className="space-y-5">
                    <div>
                        <label className="mb-2 block text-sm font-medium text-[#49362D]">
                            Tipo de chave
                        </label>

                        <select
                            value={config.tipoChavePix || "CPF"}
                            onChange={(e) => atualizar("tipoChavePix", e.target.value)}
                            className={inputClass}
                        >
                            <option value="CPF">CPF</option>
                            <option value="CNPJ">CNPJ</option>
                            <option value="EMAIL">E-mail</option>
                            <option value="TELEFONE">Telefone</option>
                            <option value="ALEATORIA">Chave aleatória</option>
                        </select>
                    </div>

                    <div>
                        <label className="mb-2 flex items-center gap-2 text-sm font-medium text-[#49362D]">
                            <KeyRound size={15} />
                            Chave PIX
                        </label>

                        <input
                            type="text"
                            value={config.chavePix || ""}
                            onChange={(e) => atualizar("chavePix", e.target.value)}
                            placeholder="Digite sua chave PIX"
                            className={inputClass}
                        />
                    </div>

                    <div>
                        <label className="mb-2 flex items-center gap-2 text-sm font-medium text-[#49362D]">
                            <UserRound size={15} />
                            Nome do titular
                        </label>

                        <input
                            type="text"
                            value={config.titularPix || ""}
                            onChange={(e) => atualizar("titularPix", e.target.value)}
                            placeholder="Nome completo ou razão social"
                            className={inputClass}
                        />
                    </div>

                    <div className="flex gap-3 rounded-xl bg-[#F9F5F2] p-4">
                        <ShieldCheck size={19} className="mt-0.5 shrink-0 text-[#A83216]" />

                        <p className="text-xs leading-relaxed text-[#806F65]">
                            Os dados cadastrados serão utilizados para apresentar
                            as informações de pagamento PIX aos clientes durante
                            a finalização do pedido.
                        </p>
                    </div>
                </div>
            )}

            {!config.pixAtivo && (
                <p className="rounded-xl bg-[#F9F5F2] p-4 text-sm text-[#8A7B72]">
                    O recebimento via PIX está desativado para sua loja.
                </p>
            )}
        </section>
    );
}

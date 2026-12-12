
import { useEffect, useState } from "react";
import { MapPin, Save, Loader2, CheckCircle2 } from "lucide-react";

import {
    buscarEnderecoLoja,
    cadastrarEnderecoLoja,
    atualizarEnderecoLoja
} from "../../services/enderecoLojaService";

const enderecoInicial = {
    cep: "",
    estado: "",
    cidade: "",
    bairro: "",
    logradouro: "",
    rua: "",
    numero: "",
    complemento: "",
    pontoReferencia: "",
    latitude: "",
    longitude: ""
};

function EnderecoLoja() {
    const [form, setForm] = useState(enderecoInicial);
    const [existeEndereco, setExisteEndereco] = useState(false);
    const [carregando, setCarregando] = useState(true);
    const [salvando, setSalvando] = useState(false);
    const [mensagem, setMensagem] = useState("");

    useEffect(() => {
        carregarEndereco();
    }, []);

    async function carregarEndereco() {
        try {
            const dados = await buscarEnderecoLoja();

            setForm({
                ...enderecoInicial,
                ...dados,
                latitude: dados.latitude ?? "",
                longitude: dados.longitude ?? ""
            });

            setExisteEndereco(true);
        } catch (error) {
            if (error.response?.status !== 404) {
                setMensagem("Não foi possível carregar o endereço.");
            }
        } finally {
            setCarregando(false);
        }
    }

    function handleChange(e) {
        const { name, value } = e.target;

        setForm(prev => ({
            ...prev,
            [name]: value
        }));
    }

    async function salvarEndereco(e) {
        e.preventDefault();
        setSalvando(true);
        setMensagem("");

        try {
            const dados = {
                ...form,
                latitude: form.latitude === "" ? null : Number(form.latitude),
                longitude: form.longitude === "" ? null : Number(form.longitude)
            };

            if (existeEndereco) {
                await atualizarEnderecoLoja(dados);
            } else {
                await cadastrarEnderecoLoja(dados);
                setExisteEndereco(true);
            }

            setMensagem("Endereço salvo com sucesso!");
        } catch (error) {
            setMensagem(
                error.response?.data?.message ||
                "Erro ao salvar endereço. Tente novamente."
            );
        } finally {
            setSalvando(false);
        }
    }

    const campo = (label, name, placeholder, options = {}) => (
        <div className={options.className || ""}>
            <label className="block text-sm font-medium text-gray-700 mb-2">
                {label}
            </label>

            <input
                type={options.type || "text"}
                name={name}
                value={form[name]}
                onChange={handleChange}
                placeholder={placeholder}
                required={options.required || false}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
            />
        </div>
    );

    if (carregando) {
        return (
            <div className="flex justify-center py-16">
                <Loader2 className="animate-spin text-red-600" size={28} />
            </div>
        );
    }

    return (
        <form onSubmit={salvarEndereco} className="space-y-6">

            {/* Cabeçalho */}
            <div className="flex items-center gap-3">
                <div className="bg-red-50 p-3 rounded-xl">
                    <MapPin className="text-red-600" size={22} />
                </div>

                <div>
                    <h2 className="text-lg font-semibold text-gray-900">
                        Endereço da loja
                    </h2>
                    <p className="text-sm text-gray-500">
                        Informe onde sua loja está localizada.
                    </p>
                </div>
            </div>

            {/* Localização */}
            <div className="bg-white border border-gray-100 rounded-2xl p-6 space-y-5">
                <div>
                    <h3 className="font-semibold text-gray-900">
                        Localização
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                        Informações sobre a localização da sua loja.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {campo("CEP", "cep", "00000-000", { required: true })}
                    {campo("Estado", "estado", "Ex: PE", { required: true })}
                    {campo("Cidade", "cidade", "Sua cidade", { required: true })}
                </div>
            </div>

            {/* Endereço */}
            <div className="bg-white border border-gray-100 rounded-2xl p-6 space-y-5">
                <div>
                    <h3 className="font-semibold text-gray-900">
                        Dados do endereço
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                        Complete os dados do endereço comercial.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {campo("Bairro", "bairro", "Nome do bairro", { required: true })}
                    {campo("Logradouro", "logradouro", "Ex: Avenida, Rua, Travessa")}
                    {campo("Rua", "rua", "Nome da rua", { required: true })}
                    {campo("Número", "numero", "Ex: 123", { required: true })}
                </div>
            </div>

            {/* Complemento */}
            <div className="bg-white border border-gray-100 rounded-2xl p-6 space-y-5">
                <div>
                    <h3 className="font-semibold text-gray-900">
                        Informações adicionais
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                        Ajude transportadoras e entregadores a encontrar sua loja.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {campo("Complemento", "complemento", "Sala, bloco, apartamento...")}
                    {campo("Ponto de referência", "pontoReferencia", "Próximo a...")}
                </div>
            </div>

            {/* Geolocalização */}
            <details className="bg-white border border-gray-100 rounded-2xl p-6">
                <summary className="font-semibold text-gray-800 cursor-pointer">
                    Configurações avançadas de localização
                </summary>

                <p className="text-sm text-gray-500 mt-3 mb-5">
                    Coordenadas geográficas utilizadas para localização no mapa.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {campo("Latitude", "latitude", "-8.000000", { type: "number" })}
                    {campo("Longitude", "longitude", "-34.000000", { type: "number" })}
                </div>
            </details>

            {/* Feedback */}
            {mensagem && (
                <div className={`flex items-center gap-2 rounded-xl p-4 text-sm ${
                    mensagem.includes("sucesso")
                        ? "bg-green-50 text-green-700"
                        : "bg-red-50 text-red-700"
                }`}>
                    {mensagem.includes("sucesso") && (
                        <CheckCircle2 size={18} />
                    )}
                    {mensagem}
                </div>
            )}

            {/* Botão */}
            <div className="flex justify-end">
                <button
                    type="submit"
                    disabled={salvando}
                    className="flex items-center justify-center gap-2 rounded-xl bg-[#B83225] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#98291F] disabled:opacity-60"
                >
                    {salvando ? (
                        <Loader2 className="animate-spin" size={18} />
                    ) : (
                        <Save size={18} />
                    )}

                    {salvando ? "Salvando..." : "Salvar endereço"}
                </button>
            </div>
        </form>
    );
}

export default EnderecoLoja;

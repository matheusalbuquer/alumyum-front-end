
const NOMINATIM_URL = "https://nominatim.openstreetmap.org/search";

const cacheBairros = new Map();

function normalizar(valor) {
    return String(valor || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim()
        .toLowerCase();
}

export async function buscarLocalizacaoBairro(bairro, cidade, estado) {
    const nomeBairro = bairro.trim();
    const nomeCidade = cidade.trim();
    const uf = estado.trim().toUpperCase();

    const chave = `${nomeBairro}-${nomeCidade}-${uf}`.toLowerCase();

    if (cacheBairros.has(chave)) {
        return cacheBairros.get(chave);
    }

    const parametros = new URLSearchParams({
        q: `${nomeBairro}, ${nomeCidade}, ${uf}, Pernambuco, Brasil`,
        format: "jsonv2",
        addressdetails: "1",
        limit: "10",
        countrycodes: "br"
    });

    const resposta = await fetch(
        `${NOMINATIM_URL}?${parametros}`,
        {
            headers: {
                Accept: "application/json"
            }
        }
    );

    if (!resposta.ok) {
        throw new Error(`Erro ao consultar o bairro ${nomeBairro}.`);
    }

    const resultados = await resposta.json();

    const bairroNormalizado = normalizar(nomeBairro);
    const cidadeNormalizada = normalizar(nomeCidade);

    const resultadoValido = resultados.find(item => {
        const endereco = item.address || {};

        const nomesBairro = [
            endereco.suburb,
            endereco.neighbourhood,
            endereco.quarter,
            endereco.city_district
        ].map(normalizar);

        const nomesCidade = [
            endereco.city,
            endereco.town,
            endereco.municipality,
            endereco.village
        ].map(normalizar);

        return (
            nomesBairro.includes(bairroNormalizado) &&
            nomesCidade.includes(cidadeNormalizada) &&
            normalizar(endereco.country_code) === "br"
        );
    });

    if (!resultadoValido) {
        throw new Error(
            `Não foi possível confirmar o bairro ${nomeBairro} em ${nomeCidade}/${uf}.`
        );
    }

    const localizacao = {
        latitude: Number(resultadoValido.lat),
        longitude: Number(resultadoValido.lon),
        enderecoEncontrado: resultadoValido.display_name,
        tipo: resultadoValido.type,
        classe: resultadoValido.class
    };

    if (
        !Number.isFinite(localizacao.latitude) ||
        !Number.isFinite(localizacao.longitude) ||
        localizacao.latitude < -90 ||
        localizacao.latitude > 90 ||
        localizacao.longitude < -180 ||
        localizacao.longitude > 180
    ) {
        throw new Error("O serviço retornou coordenadas inválidas.");
    }

    cacheBairros.set(chave, localizacao);

    return localizacao;
}

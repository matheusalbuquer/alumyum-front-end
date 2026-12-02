

import { useCallback, useEffect, useState } from "react";


import {

    MapContainer,

    TileLayer,

    Marker,

    Popup,

    Circle,

    GeoJSON,

    useMap,

    useMapEvents

} from "react-leaflet";


import {

    MapPin,

    Pencil,

    RefreshCw,

    Truck,

    Save,

    X,

    Map as MapIcon

} from "lucide-react";


import "leaflet/dist/leaflet.css";


import {

    buscarEnderecoLoja,

    listarFaixasEntrega,

    listarRegioesEntrega,

    atualizarEnderecoLoja

} from "../../services/deliveryService";

import {

    buscarLocalizacaoBairro

} from "../../services/bairroGeoService";


import { buscarMalhaMunicipio } from "../../services/municipiosGeoServices";


const CORES = [

    "#16A34A",

    "#E5A000",

    "#EA580C",

    "#B42318",

    "#7C3AED",

    "#2563EB"

];


const CORES_REGIOES = [

    "#A51E0D",

    "#2563EB",

    "#16A34A",

    "#7C3AED",

    "#EA580C",

    "#0891B2"

];


const CENTRO_PADRAO = [-8.05, -34.90];


function coordenadasValidas(latitude, longitude) {

    if (latitude == null || longitude == null) {

        return false;

    }


    const lat = Number(latitude);

    const lng = Number(longitude);


    return (

        Number.isFinite(lat) &&

        Number.isFinite(lng) &&

        lat >= -90 &&

        lat <= 90 &&

        lng >= -180 &&

        lng <= 180

    );

}


function formatarMoeda(valor) {

    return Number(valor || 0).toLocaleString("pt-BR", {

        style: "currency",

        currency: "BRL"

    });

}


function RecentrarMapa({ centro }) {

    const mapa = useMap();


    useEffect(() => {

        mapa.setView(centro, mapa.getZoom());

    }, [centro, mapa]);


    return null;

}


function CapturarClique({ ativo, onSelecionar }) {

    useMapEvents({

        click(evento) {

            if (!ativo) return;


            onSelecionar([

                evento.latlng.lat,

                evento.latlng.lng

            ]);

        }

    });


    return null;

}


export default function DeliveryMap() {

    const [endereco, setEndereco] = useState(null);

    const [faixas, setFaixas] = useState([]);

    const [regioes, setRegioes] = useState([]);


    const [localizacoesBairros, setLocalizacoesBairros] = useState([]);

    const [carregandoBairros, setCarregandoBairros] = useState(false);

    const [erroBairros, setErroBairros] = useState("");


    const [malhasMunicipais, setMalhasMunicipais] = useState([]);


    const [centro, setCentro] = useState(CENTRO_PADRAO);

    const [centroOriginal, setCentroOriginal] = useState(CENTRO_PADRAO);


    const [carregando, setCarregando] = useState(true);

    const [carregandoMalhas, setCarregandoMalhas] = useState(false);

    const [salvandoCentro, setSalvandoCentro] = useState(false);


    const [erro, setErro] = useState("");

    const [erroMalhas, setErroMalhas] = useState("");

    const [aviso, setAviso] = useState("");


    const [modoEdicao, setModoEdicao] = useState(false);

    const [centroAlterado, setCentroAlterado] = useState(false);


    const centroValido = coordenadasValidas(

        endereco?.latitude,

        endereco?.longitude

    );


    const centroSelecionadoValido = coordenadasValidas(

        centro[0],

        centro[1]

    );


    const faixasOrdenadas = [...faixas].sort(

        (a, b) =>

            Number(a.distanciaFinalKm) -

            Number(b.distanciaFinalKm)

    );


    // CARREGAR ENDEREÇO, FAIXAS E REGIÕES

    const carregarDados = useCallback(async () => {

        setCarregando(true);

        setErro("");

        setAviso("");


        try {

            const [

                resultadoEndereco,

                resultadoFaixas,

                resultadoRegioes

            ] = await Promise.allSettled([

                buscarEnderecoLoja(),

                listarFaixasEntrega(),

                listarRegioesEntrega()

            ]);


            const erros = [];


            // ENDEREÇO DA LOJA

            if (resultadoEndereco.status === "fulfilled") {

                const enderecoApi = resultadoEndereco.value;


                setEndereco(enderecoApi);


                if (

                    coordenadasValidas(

                        enderecoApi?.latitude,

                        enderecoApi?.longitude

                    )

                ) {

                    const novoCentro = [

                        Number(enderecoApi.latitude),

                        Number(enderecoApi.longitude)

                    ];


                    setCentro(novoCentro);

                    setCentroOriginal(novoCentro);

                    setCentroAlterado(false);

                    setModoEdicao(false);

                } else {

                    setCentro(CENTRO_PADRAO);

                    setCentroOriginal(CENTRO_PADRAO);


                    setAviso(

                        "A loja ainda não possui um centro de distribuição definido. Selecione uma localização no mapa."

                    );

                }

            } else {

                setEndereco(null);


                erros.push(

                    "Não foi possível carregar o endereço da loja."

                );

            }


            // FAIXAS DE DISTÂNCIA

            if (resultadoFaixas.status === "fulfilled") {

                const faixasApi = resultadoFaixas.value || [];


                const faixasAtivas = faixasApi

                    .filter(faixa => faixa.ativo === true)

                    .sort(

                        (a, b) =>

                            Number(a.distanciaFinalKm) -

                            Number(b.distanciaFinalKm)

                    );


                setFaixas(faixasAtivas);

            } else {

                setFaixas([]);


                erros.push(

                    "Não foi possível carregar as faixas de entrega."

                );

            }


            // REGIÕES CADASTRADAS

            if (resultadoRegioes.status === "fulfilled") {

                const regioesApi = resultadoRegioes.value || [];


                const regioesAtivas = regioesApi.filter(

                    regiao => regiao.ativo === true

                );


                setRegioes(regioesAtivas);

            } else {

                setRegioes([]);


                erros.push(

                    "Não foi possível carregar as regiões de entrega."

                );

            }


            if (erros.length > 0) {

                setErro(erros.join(" "));

            }

        } catch (error) {

            console.error("Erro ao carregar configurações:", error);


            setErro(

                error.message ||

                "Não foi possível carregar as configurações de entrega."

            );

        } finally {

            setCarregando(false);

        }

    }, []);


    useEffect(() => {

        carregarDados();

    }, [carregarDados]);


    // CARREGAR LIMITES MUNICIPAIS DO IBGE

    useEffect(() => {

        let cancelado = false;


        async function carregarMalhas() {

            const cidades = regioes.filter(

                regiao =>

                    regiao.tipoRegiao === "CIDADE" &&

                    regiao.cidade &&

                    regiao.estado

            );


            console.log("REGIÕES RECEBIDAS DA API:", regioes);


            console.log("CIDADES QUE SERÃO DESENHADAS:", cidades);


            console.log("MALHAS MUNICIPAIS CARREGADAS:", malhasMunicipais);

            // Evita consultar a mesma cidade mais de uma vez

            const cidadesUnicas = Array.from(

                new Map(

                    cidades.map(regiao => [

                        `${regiao.cidade.trim().toLowerCase()}-${regiao.estado.trim().toUpperCase()}`,

                        regiao

                    ])

                ).values()

            );


            if (cidadesUnicas.length === 0) {

                setMalhasMunicipais([]);

                setErroMalhas("");

                setCarregandoMalhas(false);

                return;

            }


            setCarregandoMalhas(true);

            setErroMalhas("");


            const resultados = await Promise.allSettled(

                cidadesUnicas.map(async regiao => {

                    const geojson = await buscarMalhaMunicipio(

                        regiao.cidade,

                        regiao.estado

                    );


                    return {

                        regiao,

                        geojson

                    };

                })

            );


            if (cancelado) return;


            const carregadas = resultados

                .filter(resultado => resultado.status === "fulfilled")

                .map(resultado => resultado.value);


            const falhas = resultados.filter(

                resultado => resultado.status === "rejected"

            );


            setMalhasMunicipais(carregadas);


            if (falhas.length > 0) {

                console.error(

                    "Falhas ao carregar limites municipais:",

                    falhas.map(resultado => resultado.reason)

                );


                setErroMalhas(

                    `${falhas.length} município(s) não puderam ser exibidos. Confira o nome da cidade e a UF cadastrados.`

                );

            }


            setCarregandoMalhas(false);

        }


        carregarMalhas();


        return () => {

            cancelado = true;

        };

    }, [regioes]);


// CARREGAR LOCALIZAÇÕES DOS BAIRROS
    useEffect(() => {
        let cancelado = false;

        async function carregarBairros() {
            const bairros = regioes.filter(
                regiao =>
                    regiao.tipoRegiao === "BAIRRO" &&
                    regiao.bairro?.trim() &&
                    regiao.cidade?.trim() &&
                    regiao.estado?.trim()
            );

            setLocalizacoesBairros([]);
            setErroBairros("");

            if (bairros.length === 0) {
                setCarregandoBairros(false);
                return;
            }

            setCarregandoBairros(true);
            const encontrados = [];
            const falhas = [];

            for (let indice = 0; indice < bairros.length; indice++) {
                if (cancelado) return;

                const regiao = bairros[indice];

                try {
                    const localizacao = await buscarLocalizacaoBairro(
                        regiao.bairro,
                        regiao.cidade,
                        regiao.estado
                    );

                    const latitude = Number(localizacao?.latitude);
                    const longitude = Number(localizacao?.longitude);

                    if (!coordenadasValidas(latitude, longitude)) {
                        throw new Error("Coordenadas inválidas para este bairro.");
                    }

                    encontrados.push({
                        regiao,
                        localizacao: { ...localizacao, latitude, longitude }
                    });
                } catch (error) {
                    console.error(
                        `Erro ao localizar ${regiao.bairro}/${regiao.cidade}:`,
                        error
                    );
                    falhas.push(regiao);
                }

                if (indice < bairros.length - 1) {
                    await new Promise(resolve => setTimeout(resolve, 1100));
                }
            }

            if (cancelado) return;

            setLocalizacoesBairros(encontrados);
            setErroBairros(
                falhas.length
                    ? `${falhas.length} bairro(s) não tiveram localização confirmada. Confira os nomes cadastrados.`
                    : ""
            );
            setCarregandoBairros(false);
        }

        carregarBairros();

        return () => {
            cancelado = true;
        };
    }, [regioes]);


    function selecionarCentro(novoCentro) {

        setCentro(novoCentro);

        setCentroAlterado(true);

        setErro("");

        setAviso("");

    }


    function cancelarEdicao() {

        setCentro(centroOriginal);

        setCentroAlterado(false);

        setModoEdicao(false);

        setErro("");

    }


    async function salvarCentro() {

        if (!endereco) {

            setErro(

                "Cadastre primeiro o endereço da loja antes de salvar o centro."

            );

            return;

        }


        if (!centroSelecionadoValido) {

            setErro("Selecione uma localização válida no mapa.");

            return;

        }


        try {

            setSalvandoCentro(true);

            setErro("");

            setAviso("");


            const dados = {

                cep: endereco.cep,

                estado: endereco.estado,

                cidade: endereco.cidade,

                bairro: endereco.bairro,

                logradouro: endereco.logradouro,

                rua: endereco.logradouro,

                numero: endereco.numero,

                complemento: endereco.complemento,

                pontoReferencia: endereco.pontoReferencia,

                latitude: centro[0],

                longitude: centro[1]

            };


            const resposta = await atualizarEnderecoLoja(dados);


            if (

                !coordenadasValidas(

                    resposta?.latitude,

                    resposta?.longitude

                )

            ) {

                throw new Error(

                    "O servidor não retornou as coordenadas atualizadas."

                );

            }


            const centroSalvo = [

                Number(resposta.latitude),

                Number(resposta.longitude)

            ];


            setEndereco(resposta);

            setCentro(centroSalvo);

            setCentroOriginal(centroSalvo);


            setCentroAlterado(false);

            setModoEdicao(false);


            setAviso(

                "Centro de distribuição atualizado com sucesso."

            );

        } catch (error) {

            console.error(

                "Erro ao salvar centro de distribuição:",

                error

            );


            setErro(

                error.message ||

                "Não foi possível salvar o novo centro."

            );

        } finally {

            setSalvandoCentro(false);

        }

    }


    function alternarEdicao() {

        if (modoEdicao) {

            cancelarEdicao();

            return;

        }


        setErro("");

        setAviso("");

        setModoEdicao(true);

    }


    return (

        <div className="space-y-5">


            {/* MAPA DE COBERTURA */}

            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">


                {/* CABEÇALHO */}

                <div className="flex flex-wrap items-center justify-between gap-3 border-b p-4">


                    <div>

                        <h2 className="font-semibold text-gray-800">

                            Mapa de cobertura

                        </h2>


                        <p className="text-xs text-gray-500">

                            Visualize o alcance das entregas da sua loja.

                        </p>

                    </div>


                    <div className="flex flex-wrap items-center gap-2">


                        <button

                            type="button"

                            onClick={alternarEdicao}

                            disabled={

                                !endereco ||

                                carregando ||

                                salvandoCentro

                            }

                            className="flex items-center gap-2 rounded-lg bg-gray-100 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-50"

                        >

                            {modoEdicao ? (

                                <>

                                    <X size={16} />

                                    Cancelar edição

                                </>

                            ) : (

                                <>

                                    <Pencil size={16} />

                                    Selecionar centro

                                </>

                            )}

                        </button>


                        {centroAlterado && (

                            <button

                                type="button"

                                onClick={salvarCentro}

                                disabled={salvandoCentro || !endereco}

                                className="flex items-center gap-2 rounded-lg bg-[#A51E0D] px-3 py-2 text-sm font-semibold text-white hover:bg-[#861808] disabled:cursor-not-allowed disabled:opacity-50"

                            >

                                {salvandoCentro ? (

                                    <>

                                        <RefreshCw

                                            size={16}

                                            className="animate-spin"

                                        />

                                        Salvando...

                                    </>

                                ) : (

                                    <>

                                        <Save size={16} />

                                        Salvar centro

                                    </>

                                )}

                            </button>

                        )}

                    </div>

                </div>


                {/* MAPA */}

                {carregando ? (

                    <div className="flex h-[480px] items-center justify-center gap-2 text-sm text-gray-500">

                        <RefreshCw

                            size={18}

                            className="animate-spin"

                        />

                        Carregando mapa e configurações...

                    </div>

                ) : (

                    <MapContainer

                        center={centro}

                        zoom={12}

                        scrollWheelZoom={true}

                        className="h-[480px] w-full"

                    >

                        <RecentrarMapa centro={centro} />


                        <TileLayer

                            attribution='&copy; OpenStreetMap'

                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"

                        />


                        <CapturarClique

                            ativo={modoEdicao}

                            onSelecionar={selecionarCentro}

                        />


                        {/* MUNICÍPIOS CADASTRADOS */}

                        {malhasMunicipais.map((item, index) => {

                            const cor =

                                CORES_REGIOES[index % CORES_REGIOES.length];


                            return (

                                <GeoJSON

                                    key={`${item.regiao.cidade}-${item.regiao.estado}`}

                                    data={item.geojson}

                                    style={{

                                        color: cor,

                                        weight: 3,

                                        opacity: 1,

                                        fillColor: cor,

                                        fillOpacity: 0.35

                                    }}

                                    onEachFeature={(feature, layer) => {

                                        const conteudo = document.createElement("div");


                                        const titulo = document.createElement("strong");

                                        titulo.textContent =

                                            `${item.regiao.cidade}/${item.regiao.estado}`;


                                        const tipo = document.createElement("p");

                                        tipo.textContent = "Região de entrega";


                                        const frete = document.createElement("p");

                                        frete.textContent =

                                            `Frete: ${formatarMoeda(item.regiao.valorFrete)}`;


                                        const prazo = document.createElement("p");

                                        prazo.textContent =

                                            `Prazo: ${item.regiao.prazoMinimoDias} a ${item.regiao.prazoMaximoDias} dias`;


                                        conteudo.append(

                                            titulo,

                                            tipo,

                                            frete,

                                            prazo

                                        );


                                        layer.bindPopup(conteudo);

                                    }}

                                />

                            );

                        })}


                    {/* BAIRROS CADASTRADOS */}

                    {localizacoesBairros.map((item, index) => (

                        <Marker

                            key={`bairro-${item.regiao.id ?? index}`}

                            position={[

                                item.localizacao.latitude,

                                item.localizacao.longitude

                            ]}

                        >

                            <Popup>

                                <div className="min-w-[180px] space-y-1">

                                    <strong className="text-[#A51E0D]">

                                        {item.regiao.bairro}

                                    </strong>


                                    <p>

                                        {item.regiao.cidade}/{item.regiao.estado}

                                    </p>


                                    <p>

                                        Frete: {formatarMoeda(item.regiao.valorFrete)}

                                    </p>


                                    <p>

                                        Prazo: {item.regiao.prazoMinimoDias} a{" "}

                                        {item.regiao.prazoMaximoDias} dias

                                    </p>


                                    <p className="text-xs text-gray-500">

                                        Localização aproximada

                                    </p>


                                    <p className="text-xs text-gray-400">

                                        {item.localizacao.enderecoEncontrado}

                                    </p>

                                </div>

                            </Popup>

                        </Marker>

                    ))}


                        {/* CÍRCULOS DE DISTÂNCIA */}

                        {[...faixasOrdenadas]

                            .reverse()

                            .map((faixa, index) => {

                                const raio =

                                    Number(faixa.distanciaFinalKm) * 1000;


                                const cor =

                                    CORES[

                                        (faixasOrdenadas.length - 1 - index) %

                                        CORES.length

                                    ];


                                return (

                                    <Circle

                                        key={faixa.id}

                                        center={centro}

                                        radius={raio}

                                        pathOptions={{

                                            color: cor,

                                            fillColor: cor,

                                            fillOpacity: 0.04,

                                            weight: 2

                                        }}

                                    >

                                        <Popup>

                                            <strong>

                                                {Number(faixa.distanciaInicialKm)} a{" "}

                                                {Number(faixa.distanciaFinalKm)} km

                                            </strong>


                                            <br />


                                            Frete: {formatarMoeda(faixa.valorFrete)}


                                            <br />


                                            Prazo: {faixa.prazoMinimoDias} a{" "}

                                            {faixa.prazoMaximoDias} dias

                                        </Popup>

                                    </Circle>

                                );

                            })}


                        {/* MARCADOR DO CENTRO */}

                        {(centroValido || centroAlterado) && (

                            <Marker position={centro}>

                                <Popup>

                                    <strong>Centro de distribuição</strong>


                                    <br />


                                    {endereco?.logradouro || "Localização selecionada"}


                                    {endereco?.numero

                                        ? `, ${endereco.numero}`

                                        : ""}

                                </Popup>

                            </Marker>

                        )}

                    </MapContainer>

                )}


                {/* INFORMAÇÕES DO MAPA */}

                <div className="space-y-2 border-t bg-gray-50 px-4 py-3">


                    <div className="flex items-center gap-2 text-xs text-gray-600">

                        <MapPin

                            size={15}

                            className="text-[#B42318]"

                        />


                        Centro selecionado:{" "}

                        {centro[0].toFixed(5)}, {centro[1].toFixed(5)}

                    </div>


                    {modoEdicao && (

                        <p className="text-xs text-blue-700">

                            Clique em qualquer ponto do mapa para selecionar

                            o centro de distribuição.

                        </p>

                    )}


                    {centroAlterado && (

                        <p className="text-xs text-orange-700">

                            Você alterou a localização. Clique em

                            "Salvar centro" para confirmar ou em

                            "Cancelar edição" para descartar.

                        </p>

                    )}


                    {carregandoMalhas && (

                        <div className="flex items-center gap-2 text-xs text-gray-500">

                            <RefreshCw

                                size={13}

                                className="animate-spin"

                            />

                            Carregando limites geográficos dos municípios...

                        </div>

                    )}


                    {malhasMunicipais.length > 0 && (
                        <div className="flex items-center gap-2 text-xs text-green-700">
                            <MapIcon size={14} />
                            {malhasMunicipais.length} município(s) representado(s) no mapa.
                        </div>
                    )}

                    {carregandoBairros && (
                        <div className="flex items-center gap-2 text-xs text-blue-700">
                            <RefreshCw size={13} className="animate-spin" />
                            Localizando bairros cadastrados...
                        </div>
                    )}

                    {localizacoesBairros.length > 0 && (
                        <div className="flex items-center gap-2 text-xs text-green-700">
                            <MapPin size={14} />
                            {localizacoesBairros.length} bairro(s) localizado(s) no mapa.
                        </div>
                    )}

                    {erroBairros && (
                        <p className="text-xs text-orange-700">{erroBairros}</p>
                    )}

                </div>

            </div>


            {/* ERROS */}

            {erro && (

                <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">

                    {erro}

                </div>

            )}


            {erroMalhas && (

                <div className="rounded-lg border border-orange-200 bg-orange-50 p-3 text-sm text-orange-700">

                    {erroMalhas}

                </div>

            )}


            {/* AVISO */}

            {aviso && (

                <div className="rounded-lg border border-blue-200 bg-blue-50 p-3 text-sm text-blue-700">

                    {aviso}

                </div>

            )}


            {/* LEGENDA */}

           {(

            malhasMunicipais.length > 0 ||

            localizacoesBairros.length > 0 ||

            faixasOrdenadas.length > 0

        ) && (

                <div className="rounded-xl border border-gray-200 bg-white p-4">

                    <h3 className="mb-3 text-sm font-semibold text-gray-800">

                        Legenda do mapa

                    </h3>


                    <div className="flex flex-wrap gap-4">

                        {malhasMunicipais.map((item, index) => (

                            <div

                                key={`${item.regiao.cidade}-${item.regiao.estado}`}

                                className="flex items-center gap-2"

                            >

                                <span

                                    className="h-3 w-3 rounded-sm"

                                    style={{

                                        backgroundColor:

                                            CORES_REGIOES[index % CORES_REGIOES.length]

                                    }}

                                />


                                <span className="text-xs text-gray-600">

                                    {item.regiao.cidade}/{item.regiao.estado}

                                </span>

                            </div>

                        ))}

                        {localizacoesBairros.length > 0 && (
                            <div className="flex items-center gap-2">
                                <MapPin size={14} className="text-[#A51E0D]" />
                                <span className="text-xs text-gray-600">
                                    Bairros cadastrados
                                </span>
                            </div>
                        )}

                        {faixasOrdenadas.length > 0 && (

                            <div className="flex items-center gap-2">

                                <span className="h-3 w-3 rounded-full border-2 border-green-600" />

                                <span className="text-xs text-gray-600">

                                    Cobertura por distância

                                </span>

                            </div>

                        )}

                    </div>

                </div>

            )}


            {/* FAIXAS DE ENTREGA */}

            <div className="rounded-xl border border-gray-200 bg-white p-5">


                <div className="mb-5">

                    <h2 className="text-lg font-bold text-gray-800">

                        Taxas por distância

                    </h2>


                    <p className="text-sm text-gray-500">

                        Faixas de entrega cadastradas para sua loja.

                    </p>

                </div>


                {carregando ? (

                    <p className="text-sm text-gray-500">

                        Carregando faixas...

                    </p>

                ) : faixasOrdenadas.length === 0 ? (

                    <div className="rounded-lg bg-gray-50 p-6 text-center">

                        <Truck

                            size={28}

                            className="mx-auto mb-2 text-gray-400"

                        />


                        <p className="text-sm font-medium text-gray-700">

                            Nenhuma faixa ativa cadastrada.

                        </p>


                        <p className="mt-1 text-xs text-gray-500">

                            Cadastre uma faixa para começar a configurar

                            suas entregas.

                        </p>

                    </div>

                ) : (

                    <div className="space-y-3">

                        {faixasOrdenadas.map((faixa, index) => (

                            <div

                                key={faixa.id}

                                className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-3 last:border-0"

                            >

                                <div className="flex items-center gap-2">

                                    <span

                                        className="h-3 w-3 rounded-full"

                                        style={{

                                            backgroundColor:

                                                CORES[index % CORES.length]

                                        }}

                                    />


                                    <div>

                                        <p className="text-sm font-semibold text-gray-700">

                                            {Number(faixa.distanciaInicialKm)} a{" "}

                                            {Number(faixa.distanciaFinalKm)} km

                                        </p>


                                        <p className="text-xs text-gray-400">

                                            Prazo: {faixa.prazoMinimoDias} a{" "}

                                            {faixa.prazoMaximoDias} dias

                                        </p>

                                    </div>

                                </div>


                                <span className="text-sm font-bold text-gray-800">

                                    {formatarMoeda(faixa.valorFrete)}

                                </span>

                            </div>

                        ))}

                    </div>

                )}


                <div className="mt-5 flex justify-end border-t pt-4">

                    <button

                        type="button"

                        onClick={carregarDados}

                        disabled={carregando || salvandoCentro}

                        className="flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"

                    >

                        <RefreshCw

                            size={15}

                            className={carregando ? "animate-spin" : ""}

                        />


                        Atualizar dados

                    </button>

                </div>

            </div>

        </div>

    );

}

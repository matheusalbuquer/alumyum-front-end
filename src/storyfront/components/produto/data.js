
export const produto = {
    id: 1,
    nome: "Camisa Corinthians 2025 (Principal)",
    categoria: "Camisas",
    marca: "Corinthians",
    modelo: "Principal 2025",
    codigo: "CAM-CTH-2025-001",
    preco: 249.90,
    precoAntigo: 299.90,
    desconto: 17,
    avaliacao: 4.8,
    totalAvaliacoes: 128,
    estoque: 15,

    descricao:
        "A camisa principal do Corinthians 2025 combina tradição e estilo. Com design inspirado na identidade do clube, é uma peça ideal para torcer pelo time ou compor looks esportivos no dia a dia.",

    caracteristicas: [
        { nome: "Tipo", valor: "Camisa esportiva" },
        { nome: "Modelo", valor: "Principal 2025" },
        { nome: "Time", valor: "Corinthians" },
        { nome: "Cor predominante", valor: "Branco e preto" },
        { nome: "Manga", valor: "Curta" },
        { nome: "Gola", valor: "Gola V" },
        { nome: "Indicação", valor: "Uso esportivo e casual" },
        { nome: "Referência", valor: "CAM-CTH-2025-001" },
    ],
};

export const imagensProduto = [
    {
        id: 1,
        src: "/public/images/M16V7M31A1.png",
        alt: "Camisa Corinthians 2025 - Frente",
    },
    {
        id: 2,
        src: "/public/images/M16V7M31A2.png",
        alt: "Camisa Corinthians 2025 - Costas",
    },
    {
        id: 3,
        src: "/public/images/M16V7M31A3.png",
        alt: "Detalhes da camisa Corinthians",
    },
    {
        id: 4,
        src: "/public/images/M16V7M31A4.png",
        alt: "Camisa Corinthians - Vista lateral",
    },
];

export const tamanhosProduto = ["P", "M", "G", "GG", "XG"];

export const abasProduto = [
    { id: "descricao", nome: "Descrição" },
    { id: "caracteristicas", nome: "Características" },
    { id: "entrega", nome: "Entrega e devolução" },
];

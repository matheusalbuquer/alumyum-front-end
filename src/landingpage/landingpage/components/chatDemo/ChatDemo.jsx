
import { useEffect, useRef, useState } from "react";

const itens = [
    { nome: "Camisa Slim Branca", preco: "R$ 129,90", cor: "#f4f1ee", detalhe: "#9a8f88" },
    { nome: "Camisa Azul Clássica", preco: "R$ 139,90", cor: "#6b95c9", detalhe: "#27436b" },
    { nome: "Camisa Vinho Premium", preco: "R$ 149,90", cor: "#8e1f2d", detalhe: "#3b0a12" },
];

function IlustracaoCamisa({ cor, detalhe }) {
    return (
        <svg viewBox="0 0 80 80" className="w-full">
            <path
                d="M26 10l8-4 6 8 6-8 8 4 16 12-8 12-6-4v42H24V30l-6 4-8-12z"
                fill={cor}
            />

            <path
                d="M34 6l6 8-6 8-6-10zM46 6l-6 8 6 8 6-10z"
                fill="#fff"
                opacity=".92"
            />

            <path
                d="M40 14v58"
                stroke={detalhe}
                strokeWidth="1.5"
                opacity=".6"
            />

            <g fill={detalhe}>
                <circle cx="40" cy="30" r="1.5" />
                <circle cx="40" cy="42" r="1.5" />
                <circle cx="40" cy="54" r="1.5" />
            </g>
        </svg>
    );
}

export default function ChatDemo() {
    const [mensagens, setMensagens] = useState([]);
    const [digitando, setDigitando] = useState(false);
    const [textoDigitado, setTextoDigitado] = useState("");
    const [saindo, setSaindo] = useState(false);

    const mensagensRef = useRef(null);
    const visivelRef = useRef(false);

    useEffect(() => {
        const elemento = mensagensRef.current?.closest(".animacao-placeholder");

        if (!elemento) return;

        const observer = new IntersectionObserver(([entry]) => {
            visivelRef.current = entry.isIntersecting;
        }, { threshold: 0.2 });

        observer.observe(elemento);

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!mensagensRef.current) return;

        mensagensRef.current.scrollTo({
            top: mensagensRef.current.scrollHeight,
            behavior: "smooth",
        });
    }, [mensagens, digitando]);

    useEffect(() => {
        let cancelado = false;
        let temporizadores = [];

        const esperar = (ms) => new Promise((resolve) => {
            const id = setTimeout(resolve, ms);
            temporizadores.push(id);
        });

        async function aguardarVisibilidade() {
            while (!cancelado && !visivelRef.current) {
                await esperar(300);
            }
        }

        let minuto = 0;

        function horario() {
            const m = 32 + Math.floor(minuto / 2);
            minuto++;

            return `14:${String(m).padStart(2, "0")}`;
        }

        async function cliente(texto) {
            await aguardarVisibilidade();

            if (cancelado) return;

            setTextoDigitado("");

            for (const letra of texto) {
                if (cancelado) return;

                setTextoDigitado((atual) => atual + letra);
                await esperar(28);
            }

            await esperar(300);

            if (cancelado) return;

            setTextoDigitado("");

            setMensagens((atual) => [
                ...atual,
                {
                    tipo: "cliente",
                    texto,
                    hora: horario(),
                },
            ]);

            await esperar(900);
        }

        async function ia(texto, tempo = 1400) {
            await aguardarVisibilidade();

            if (cancelado) return;

            setDigitando(true);

            await esperar(tempo);

            if (cancelado) return;

            setDigitando(false);

            setMensagens((atual) => [
                ...atual,
                {
                    tipo: "ia",
                    texto,
                    hora: horario(),
                },
            ]);

            await esperar(900);
        }

        async function mostrarProdutos() {
            await aguardarVisibilidade();

            if (cancelado) return;

            setDigitando(true);

            await esperar(1200);

            if (cancelado) return;

            setDigitando(false);

            setMensagens((atual) => [
                ...atual,
                {
                    tipo: "produtos",
                    itens,
                },
            ]);

            await esperar(1500);
        }

        async function ciclo() {
            while (!cancelado) {
                minuto = 0;

                setMensagens([]);
                setDigitando(false);
                setSaindo(false);

                await esperar(900);

                if (cancelado) break;

                await cliente("Olá! Gostaria de conhecer os produtos disponíveis.");

                await ia("Olá! Seja muito bem-vindo à nossa loja! 😊", 1300);

                await ia(
                    "Posso ajudar você a encontrar o que procura. Está buscando alguma peça específica?",
                    1700
                );

                await esperar(700);

                await cliente("Estou procurando uma camisa social masculina.");

                await ia(
                    "Perfeito! Temos algumas opções disponíveis. Vou apresentar nossos modelos para você.",
                    1600
                );

                await mostrarProdutos();

                await ia("Se precisar de ajuda para escolher, estou por aqui! 😊", 1300);

                await esperar(3500);

                if (cancelado) break;

                setSaindo(true);

                await esperar(700);
            }
        }

        ciclo();

        return () => {
            cancelado = true;
            temporizadores.forEach(clearTimeout);
        };
    }, []);

    return (
        <div className="demo" data-saindo={saindo}>

            {/* CABEÇALHO */}
            <div className="demo-topo">

                <div className="demo-avatar">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
                        <path d="M12 7.5a2.5 2.5 0 1 0-2.5-2.5" />
                        <path d="M12 7.5v2L2.8 16.3A1.4 1.4 0 0 0 3.6 19h16.8a1.4 1.4 0 0 0 .8-2.7L12 9.5" />
                    </svg>
                </div>

                <div>
                    <div className="demo-nome">Cabide Assistente</div>
                    <div className="demo-status">Online</div>
                </div>

            </div>

            {/* MENSAGENS */}
            <div className="demo-msgs" ref={mensagensRef}>

                {mensagens.map((mensagem, index) => (

                    <div key={index}>

                        {mensagem.tipo === "produtos" ? (

                            <div className="produtos">

                                {mensagem.itens.map((item, i) => (
                                    <div key={i} className="produto entrou">

                                        <div className="foto">
                                            <IlustracaoCamisa
                                                cor={item.cor}
                                                detalhe={item.detalhe}
                                            />
                                        </div>

                                        <b>{item.nome}</b>
                                        <span>{item.preco}</span>

                                    </div>
                                ))}

                            </div>

                        ) : (

                            <div className={`msg ${mensagem.tipo} entrou`}>
                                {mensagem.texto}
                                <time>{mensagem.hora}</time>
                            </div>

                        )}

                    </div>

                ))}

                {digitando && (
                    <div className="msg ia digitando entrou">
                        <i />
                        <i />
                        <i />
                    </div>
                )}

            </div>

            {/* CAMPO DE ENVIO */}
            <div className="demo-envio">

                <div className="demo-campo">
                    {textoDigitado || "Digite uma mensagem"}
                </div>

                <div className="demo-enviar">
                    <svg viewBox="0 0 24 24" fill="#fff">
                        <path d="M3 20.5 21 12 3 3.5v6.7L14 12 3 13.8z" />
                    </svg>
                </div>

            </div>

        </div>
    );
}

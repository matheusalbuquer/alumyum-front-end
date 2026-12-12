
import React from "react";

const FooterLinks = () => {
    const grupos = [
        {
            titulo: "Navegação",
            links: [
                { nome: "Início", url: "#inicio" },
                { nome: "Serviços", url: "#servicos" },
                { nome: "Planos", url: "#planos" },
                { nome: "Começar", url: "/login" },
            ],
        },
        {
            titulo: "Soluções",
            links: [
                { nome: "Chatbot", url: "#servicos" },
                { nome: "Dashboard", url: "#dashboard" },
                { nome: "Vitrine", url: "#vitrine" },
                { nome: "PDV", url: "#pdv" },
            ],
        },
    ];

    return (
        <div className="
            grid grid-cols-2
            gap-6
            font-['Poppins']
            lg:col-span-2
            lg:gap-10
        ">
            {grupos.map((grupo) => (
                <div
                    key={grupo.titulo}
                    className="flex min-w-0 flex-col gap-5"
                >
                    <h3 className="text-base font-semibold text-[#FFF0E7]">
                        {grupo.titulo}
                    </h3>

                    <ul className="flex flex-col gap-3">
                        {grupo.links.map((link) => (
                            <li key={link.nome}>
                                <a
                                    href={link.url}
                                    className="
                                        inline-block
                                        text-sm text-[#D8BDB4]
                                        transition-all duration-300
                                        hover:translate-x-1
                                        hover:text-[#F28B75]
                                    "
                                >
                                    {link.nome}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );
};

export default FooterLinks;

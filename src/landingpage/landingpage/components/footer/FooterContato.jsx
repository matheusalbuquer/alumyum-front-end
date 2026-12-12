
import React from "react";

import {
    Mail,
    Phone,
    MessageCircle,
} from "lucide-react";

const FooterContato = () => {

    const contatos = [
        {
            icone: Phone,
            titulo: "Telefone",
            descricao: "(81) 9122-1429",
            link: "tel:+558191221429",
        },
        {
            icone: Mail,
            titulo: "E-mail",
            descricao: "cabidetecnologia@gmail.com",
            link: "mailto:cabidetecnologia@gmail.com",
        },
    ];

    return (
        <div className="font-['Poppins'] flex flex-col gap-5">

            <h3 className="font-semibold text-base text-[#FFF0E7]">
                Contato
            </h3>

            <div className="flex flex-col gap-4">

                {contatos.map((contato) => {
                    const Icone = contato.icone;

                    return (
                        <a
                            key={contato.titulo}
                            href={contato.link}
                            className="flex items-start gap-3 group"
                        >
                            <Icone
                                size={19}
                                className="
                                    text-temp-1
                                    shrink-0 mt-0.5
                                "
                            />

                            <div className="flex flex-col gap-1">

                                <span className="text-xs text-[#A98980]">
                                    {contato.titulo}
                                </span>

                                <span className="
                                    text-sm text-[#D8BDB4]
                                    group-hover:text-temp-1
                                    transition-colors
                                ">
                                    {contato.descricao}
                                </span>

                            </div>
                        </a>
                    );
                })}

                
                <a
                    href="https://wa.me/558191221429?text=Ol%C3%A1!%20Gostaria%20de%20conhecer%20melhor%20a%20Cabide."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                        flex items-center gap-2 mt-2
                        text-sm font-medium
                        bg-temp-1 p-3 px-5
                        rounded-full text-bege
                        hover:-translate-y-1
                        hover:shadow-lg
                        transition-all duration-300
                    "
                >
                    <MessageCircle size={18} />
                    Fale pelo WhatsApp
                </a>


            </div>

        </div>
    );
};

export default FooterContato;

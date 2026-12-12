
import React from "react";

const FooterInferior = () => {

    const anoAtual = new Date().getFullYear();

    return (
        <div className="
            flex flex-col md:flex-row
            items-center justify-between
            gap-5 font-['Poppins']
        ">

            <p className="text-xs text-[#A98980] text-center">
                © {anoAtual} <span className="font-['Fira Code'] text-temp-1    ">Cabide</span> Todos os direitos reservados.
            </p>

            <div className="
                flex flex-wrap items-center
                justify-center gap-5
            ">

                <a
                    href="/privacidade"
                    className="
                        text-xs text-[#A98980]
                        hover:text-temp-1
                        transition-colors
                    "
                >
                    Política de privacidade
                </a>

                <a
                    href="/termos"
                    className="
                        text-xs text-[#A98980]
                        hover:text-temp-1
                        transition-colors
                    "
                >
                    Termos de uso
                </a>

            </div>

        </div>
    );
};

export default FooterInferior;

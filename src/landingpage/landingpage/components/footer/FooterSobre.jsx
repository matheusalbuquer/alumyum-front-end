
import React from "react";

const FooterSobre = () => {
    return (
        <div className=" flex flex-col gap-4 ">

            <a
                href="#inicio"
                className="
                    font-['Fira Code'] text-2xl font-semibold tracking-tight
                    text-bege w-fit
                    hover:text-temp-1 transition-colors items-center gap-2  flex
                "
            >
                Cabide
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-coat-hanger preview-icon "><path d="M9 5a3 3 0 1 1 5.1 2.1l-1.5 1.5A2 2 0 0 0 12 10v1" /><path d="M4 21a2 2 0 0 1-1.1-3.7L12 11l9.2 6.4A2 2 0 0 1 20 21Z" /></svg>

            </a>

            <p className="font-['Poppins'] text-sm text-[#D8BDB4] leading-7 max-w-xs">
                Uma plataforma completa, pronta para oferecer um ambiente unificado para alavancar as vendas da sua empresa.

            </p>

        </div>
    );
};

export default FooterSobre;
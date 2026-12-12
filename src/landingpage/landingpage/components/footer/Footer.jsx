
import React from "react";

import FooterSobre from "./FooterSobre";
import FooterLinks from "./FooterLinks";
import FooterContato from "./FooterContato";
import FooterSocials from "./FooterSocials";
import FooterInferior from "./FooterInferior";

const Footer = () => {
    return (
        <footer
            id="contato"
            className="relative w-full overflow-hidden bg-[#1C0809] text-[#FFF0E7]"
        >
            <div className="
                relative z-10
                mx-auto w-full max-w-7xl
                px-6 py-12
                md:px-10
                lg:py-14
            ">

                
            <div className="
                grid grid-cols-1
                gap-10
                sm:grid-cols-2
                lg:grid-cols-5
                lg:gap-8
            ">
                <FooterSobre />

                <FooterSocials />

                <FooterLinks />

                <FooterContato />
            </div>

                <div className="
                    my-8 h-px w-full
                    bg-[#59302C]
                " />

                <FooterInferior />

            </div>
        </footer>
    );
};

export default Footer;


import React from "react";

import Sidebar from "../../components/sidebar/Sidebar";
import SettingsHeader from "../../components/settings/SettingsHeader";
import DadosEmpresa from "../../components/settings/DadosEmpresa";
import EnderecoLoja from "../../components/settings/EnderecoLoja";
import HorarioFuncionamento from "../../components/settings/HorarioFuncionamento";

function Settings() {
    return (
        <div className="font-['Poppins'] flex min-h-screen bg-slate-50">
            <Sidebar />
            <main className="min-w-0 flex-1 px-5 py-18 md:py-6 lg:px-8 overflow-y-auto">
                <div className="max-auto max-w-8xl space-y-6 sm:space-y-8">

                    <SettingsHeader />

                    <DadosEmpresa />

                    <div className="border-t border-gray-200 pt-8">
                        <EnderecoLoja />
                    </div>

                    <div className="border-t border-gray-200 pt-8">
                        <HorarioFuncionamento />
                    </div>

                </div>
            </main>
        </div>
    );
}

export default Settings;

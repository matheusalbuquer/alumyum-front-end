
import React from "react";

import Sidebar from "../../components/sidebar/Sidebar";
import SettingsHeader from "../../components/settings/SettingsHeader";
import DadosEmpresa from "../../components/settings/DadosEmpresa";
import EnderecoLoja from "../../components/settings/EnderecoLoja";
import HorarioFuncionamento from "../../components/settings/HorarioFuncionamento";

function Settings() {
    return (
        <div className="flex min-h-screen bg-slate-50">
            <Sidebar />

            <main className="min-w-0 flex-1 overflow-y-auto p-6 md:p-8">
                <div className="mx-auto max-w-6xl space-y-8">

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


import React from "react";

import Sidebar from "../../components/sidebar/Sidebar";
import SettingsHeader from "../../components/settings/SettingsHeader";
import EnderecoLoja from "../../components/settings/EnderecoLoja";

function Settings() {
    return (
        <div className="flex min-h-screen bg-slate-50">
            <Sidebar />

            <main className="min-w-0 flex-1 overflow-y-auto p-6 md:p-8">
                <div className="mx-auto max-w-6xl space-y-8">
                    <SettingsHeader />
                    <EnderecoLoja />
                </div>
            </main>
        </div>
    );
}

export default Settings;

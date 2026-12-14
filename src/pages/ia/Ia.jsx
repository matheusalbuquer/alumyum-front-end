import React from 'react'
import Sidebar from "../../components/sidebar/Sidebar";
import IaHeader from '../../components/ia/IaHeader';
import IaForm from "../../components/ia/IaForm"
function Ia() {
    return (
        <div className="flex min-h-screen bg-white">
            <Sidebar />
            <main className="min-w-0 flex-1 px-5 py-18 md:py-6 lg:px-8 overflow-y-auto">
                <div>
                    <IaHeader />
                    <IaForm />
                </div>
            </main>

        </div>
    )
}

export default Ia

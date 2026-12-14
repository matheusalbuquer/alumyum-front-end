import Sidebar from "../../components/sidebar/Sidebar";
import WhatsappConect from "../../components/whatsapp/WhatsappConect";
import WhatsappHeader from "../../components/whatsapp/WhatsappHeader"


function Whatsapp() {
    return (
        <div className="flex min-h-screen bg-white">
            <Sidebar />
            <main className="min-w-0 flex-1 px-5 py-18 md:py-6 lg:px-8 overflow-y-auto">
                <div>
                    <WhatsappHeader />
                </div>
                <WhatsappConect />
            </main>

        </div>

    );
}

export default Whatsapp;


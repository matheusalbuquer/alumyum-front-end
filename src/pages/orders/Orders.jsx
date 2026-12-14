
import Sidebar from "../../components/sidebar/Sidebar";
import OrdersHeader from "../../components/orders/OrdersHeader";

import OrdersList from "../../components/orders/OrdersList";
import OrderCards from "../../components/orders/OrdersCards";

function Orders() {
    return (
        <div className="flex min-h-screen bg-white">
            <Sidebar />

            <main className="min-w-0 flex-1 px-5 py-18 md:py-6 lg:px-8 overflow-y-auto">
                <div className="max-auto max-w-8xl space-y-6 sm:space-y-8">
                    <OrdersHeader />
                    <OrdersList />
                </div>
            </main>
        </div>
    );
}

export default Orders;


import React from "react";
import ReactDOM from "react-dom/client";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

//Landing Page
import LandingPage from "./landingpage/landingpage/pages/LandingPage";

// Dashboard
import Login from "./pages/login/Login";
import Dashboard from "./pages/dashboard/Dashboard";
import Conversations from "./pages/conversations/Conversations";
import Catalog from "./pages/catalog/Catalog";
import Orders from "./pages/orders/Orders";
import Reports from "./pages/reports/Reports";
import Ia from "./pages/ia/Ia";
import Whatsapp from "./pages/whatsapp/Whatsapp";
import Settings from "./pages/settings/Settings";
import Deliveries from "./pages/deliveries/Deliveries";
import PersonalizacaoVitrine from "./pages/personalizacao/PersonalizacaoVitrine";
import Payments from "./pages/payments/Payments";

// Super Admin
import DashboardSuperAdmin from "./superadmfront/pages/SuperAdmin";

import LojasSuperAdmin from "./superadmfront/pages/LojasSuperAdmin";


// Vitrine
import Home from "./storyfront/pages/vitrine/Home";
import Cart from "./storyfront/pages/cart/Cart";
import { CartProvider } from "./storyfront/context/CardContext";
import ProductDetails from "./storyfront/pages/produto/ProductDetails";
import Help from "./storyfront/pages/help/Help";
import About from "./storyfront/pages/about/About";
import Categorias from "./storyfront/pages/categorias/Categorias";
import Finalizar from "./storyfront/pages/finalizar/Finalizar";
import PDV from "./pages/pdv/PDV";

function App() {
    return (
        <BrowserRouter>
            <CartProvider>
                <Routes>
                    {/* Landing Page */}
                    <Route path="/" element={<LandingPage />} />

                    {/* Dashboard */}
                    <Route path="/login" element={<Login />} />
                    <Route path="/dashboard" element={<Dashboard />} />

                    <Route path="/pdv" element={<PDV />} />
                    <Route path="/conversations" element={<Conversations />} />
                    <Route path="/catalog" element={<Catalog />} />
                    <Route path="/orders" element={<Orders />} />
                    <Route path="/reports" element={<Reports />} />
                    <Route path="/deliveries" element={<Deliveries />} />
                    <Route path="/payments" element={<Payments />} />
                    <Route path="/ia" element={<Ia />} />
                    <Route path="/whatsapp" element={<Whatsapp />} />
                    <Route path="/settings" element={<Settings />} />
                    <Route path="/personalizacao/vitrine" element={<PersonalizacaoVitrine />}/>

                    {/* Super Admin */}
                        <Route
                            path="/superadmin"
                            element={<DashboardSuperAdmin />}
                        />

                        <Route
                            path="/superadmin/lojas"
                            element={<LojasSuperAdmin />}
                        />


                    {/* Vitrine e carrinho */}
                    <Route path="/:slug/cart" element={<Cart />} />
                    <Route path="/:slug" element={<Home />} />
                    <Route path="/:slug/product/:id" element={<ProductDetails />} />
                    <Route path="/:slug/help" element={<Help />} />
                    <Route path="/:slug/about" element={<About />} />
                    <Route path="/:slug/categories" element={<Categorias />} />
                    <Route path="/:slug/finalizar" element={<Finalizar />} />
                </Routes>
            </CartProvider>
        </BrowserRouter>
    );
}

export default App;

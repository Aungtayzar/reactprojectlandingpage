import { BrowserRouter as Router, Routes, Route, Link } from "react-router";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import PropertiesPage from "./pages/PropertyPage";
import ServicesPage from "./pages/ServicePage";
import CustomerPage from "./pages/CustomerPage";
import ContactPage from "./pages/ContactPage";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";

import FurniturePage from "./pages/FurniturePage";
import FunitureDetailPage from "./pages/FurnitureDetailPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderSuccess from "./pages/OrderSuccess";
import Breadcrumb from "./hooks/Breadcrumb";
import BackToTop from "./components/BackToTop";
function App() {
    return (
        <div className="App">
            <NavBar />

            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/abouts" element={<AboutPage />} />
                <Route path="/properties" element={<PropertiesPage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/customers" element={<CustomerPage />} />
                <Route path="/furnitures" element={<FurniturePage />} />
                <Route
                    path="/furnitures/:id"
                    element={<FunitureDetailPage />}
                />
                <Route path="/carts" element={<CartPage />} />
                <Route path="/contacts" element={<ContactPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/order-success" element={<OrderSuccess />} />
            </Routes>
            <Breadcrumb />
            <BackToTop />
            <Footer />
        </div>
    );
}

export default App;

// 29EU

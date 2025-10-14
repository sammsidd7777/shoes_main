import React, { useEffect, useState } from "react";
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

// ------------------ User Pages ------------------
import CartItem from "./pages/UserPages/Cart";
import ShowGenderProduct from "./pages/PublicPages/ShowGenderProduct";
import ProductDetail from "./pages/PublicPages/ProductDetail";
import ShopPage from "./pages/PublicPages/ShopPage";
import Shop from "./pages/PublicPages/shop";

// ------------------ Admin Pages ------------------
import ProductList from "./pages/AdminPages/ProductList";
import ProductForm from "./pages/AdminPages/Addproduct";
import CustomerList from "./pages/AdminPages/CustomerList";

// ------------------ Layouts & Utility ------------------
import Protect from "./pages/Protect";
import UserLayout from "./Layout/UserLayout";
import AdminLayout from "./Layout/AdminLayout";
import SplashScreen from "./pages/PublicPages/SplashScreen";
import Dashboard from "./pages/AdminPages/Dashboad";

const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <SplashScreen />;
  }

  // ✅ Router definition
  const router = createBrowserRouter([
    { path: "/", element: <ShopPage /> },

    {
      path: "/",
      element: <UserLayout />,
      children: [
        { path: ":gender", element: <ShowGenderProduct /> },
        { path: "cart", element: <CartItem /> },
        { path: "productDetail/:id", element: <ProductDetail /> },
      ],
    },

    { path: "/shop", element: <Shop /> },
    { path: "/home", element: <ShopPage /> },
    { path: "*", element: <h2>404 - Page Not Found</h2> },

    // ------------------ Admin Routes ------------------
    {
      path: "/admin",
      element: <Protect />,
      children: [
      
            { index: true, element: <Dashboard /> },
            { path: "dashboard", element: <Dashboard /> },
            { path: "addproduct", element: <ProductForm /> },
            { path: "productlist", element: <ProductList /> },
            { path: "customerlist", element: <CustomerList /> },
         
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default App;
